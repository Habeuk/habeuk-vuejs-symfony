import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';

/**
 * Démarrage de l'application (src/main.ts).
 *
 * Régression couverte : un ancien `main.js`, sans restauration de session, était chargé à la
 * place de `main.ts` ; l'utilisateur était déconnecté à chaque actualisation de la page.
 */
const { initSession, handlers } = vi.hoisted(() => ({
  initSession: vi.fn(),
  handlers: { expired: null as null | (() => void) },
}));

vi.mock('@/configs/rootAxiosBody', () => ({
  default: { get: vi.fn(), post: vi.fn() },
  initSession,
  onSessionExpired: (handler: () => void) => {
    handlers.expired = handler;
  },
  accessTokenStore: { getAccessToken: () => null, clear: vi.fn() },
}));
vi.mock('@/App.vue', () => ({ default: { template: '<p>application</p>' } }));

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
});

describe('démarrage', () => {
  it('index.html charge main.ts, seul fichier de démarrage', () => {
    expect(readFileSync('index.html', 'utf8')).toContain('src="/src/main.ts"');
    expect(Object.keys(import.meta.glob('/src/main.*'))).toEqual(['/src/main.ts']);
  });

  it('restaure la session avant le montage, puis renvoie vers une page de connexion existante', async () => {
    let restore: (value: { ok: boolean }) => void = () => {};
    initSession.mockReturnValue(new Promise((resolve) => (restore = resolve)));
    await import('@/main');

    expect(initSession).toHaveBeenCalledOnce();
    expect(document.querySelector('#app')?.textContent).toBe('');

    restore({ ok: false });
    await flushPromises();
    expect(document.querySelector('#app')?.textContent).toBe('application');

    const { default: router } = await import('@/router/router');
    const push = vi.spyOn(router, 'push').mockResolvedValue(undefined);
    handlers.expired?.();
    const target = push.mock.calls[0]?.[0] as { path: string };
    expect(router.resolve(target.path).name).toBe('login');
  });
});
