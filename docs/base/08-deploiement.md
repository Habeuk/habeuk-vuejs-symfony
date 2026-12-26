# 08 — Déploiement en production

Scripts repris de `facturation-photographes/frontend/scripts` (en production sur le VPS Habeuk) :
seules les lignes de configuration ont été rendues génériques (`<projet>`).
`ansible_init_symfony` remplace `<projet>` en copiant ce modèle dans `<projet>/frontend/`.

## Principe

- `dist/` est construit **en local** (`npm run build`) et versionné.
- Seul un **tag** poussé sur le dépôt `front-<projet>.git` déploie ; une branche est ignorée.
- Rien n'est construit sur le serveur : les dépendances locales (`file:../../AppVuejs/wbu-atomique`,
  `basic_axios`) n'y existent pas.

```bash
npm run build
git add dist && git commit -m "build 1.0.0"
git tag 1.0.0 && git push prod 1.0.0
```

## Fichiers (`scripts/`)

| Fichier | Rôle |
| --- | --- |
| `post-receive.sh` | Hook du dépôt nu `/home/git/front-<projet>.git` : extrait le tag dans `front-temp/`, copie `dist/` vers `/siteweb/<projet>/front/dist`, lance `deploy-prod.sh`, remet les droits (`www-data:debian`) puis supprime `front-temp/` |
| `deploy-prod.sh` | Copie `scripts/.htaccess` dans `front/dist/` |
| `.htaccess` | Routage SPA : toute URL qui n'est pas un fichier sert `index.html` |

## Serveur

```
/siteweb/<projet>/
├── front/dist/     version en ligne (DocumentRoot du vhost du front, AllowOverride All)
└── front-temp/     extraction temporaire, supprimée après chaque déploiement
```

Le dépôt nu, son hook et le vhost sont créés par `ansible_init_symfony` (question « Front Vue »).
