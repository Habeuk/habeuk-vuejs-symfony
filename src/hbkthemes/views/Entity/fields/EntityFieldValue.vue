<template>
  <!-- Textes simples (texte, email, nombre, masque) -->
  <span v-if="['text', 'email', 'number', 'inputmask'].includes(field.type)">
    {{ isEmpty(value) ? emptyPlaceholder : value }}
  </span>

  <!-- Texte long -->
  <p v-else-if="field.type === 'textarea'" class="whitespace-pre-wrap">
    {{ isEmpty(value) ? emptyPlaceholder : value }}
  </p>

  <!-- Contenu riche (CKEditor, TinyMCE, Editor PrimeVue) -->
  <div
    v-else-if="['textarea_ckeditor', 'textarea_tinymce', 'textarea_primevue'].includes(field.type)"
    class="prose prose-sm max-w-none">
    <span v-if="isEmpty(value)">{{ emptyPlaceholder }}</span>
    <div v-else v-html="value"></div>
  </div>

  <!-- Select simple -->
  <span v-else-if="field.type === 'select'">
    {{ optionLabel(value) ?? emptyPlaceholder }}
  </span>

  <!-- Multiselect / checkboxes : liste de badges -->
  <div v-else-if="['multiselect', 'checkboxes'].includes(field.type)" class="flex flex-wrap gap-2">
    <template v-if="!isEmpty(value) && Array.isArray(value) && value.length > 0">
      <Tag v-for="(item, index) in value" :key="index" :value="optionLabel(item) ?? String(item)" severity="secondary" />
    </template>
    <span v-else>{{ emptyPlaceholder }}</span>
  </div>

  <!-- Checkbox / ToggleSwitch : booléen -->
  <Tag v-else-if="['checkbox', 'toggle_switch'].includes(field.type)" :severity="value ? 'success' : 'secondary'" :value="value ? 'Oui' : 'Non'" />

  <!-- Relation simple (entity_select) -->
  <span v-else-if="field.type === 'entity_select'">
    {{ relationLabel(value) ?? emptyPlaceholder }}
  </span>

  <!-- Relation multiple (entities_select) -->
  <div v-else-if="field.type === 'entities_select'" class="flex flex-wrap gap-2">
    <template v-if="!isEmpty(value) && Array.isArray(value) && value.length > 0">
      <Tag v-for="(item, index) in value" :key="index" :value="relationLabel(item) ?? String(item?.id ?? '')" severity="secondary" />
    </template>
    <span v-else>{{ emptyPlaceholder }}</span>
  </div>

  <!-- Fichier(s) -->
  <div v-else-if="field.type === 'file_upload'" class="flex flex-wrap gap-3">
    <template v-if="Array.isArray(value) && value.length > 0">
      <FileView v-for="(item, index) in value" :key="index" :file-id="item.id ?? item" />
    </template>
    <FileView v-else-if="value && value.id" :file-id="value.id" />
    <span v-else>{{ emptyPlaceholder }}</span>
  </div>

  <!-- Arbre de sélection -->
  <div v-else-if="field.type === 'tree'" class="flex flex-wrap gap-2">
    <template v-if="treeSelectedLabels.length > 0">
      <Tag v-for="(label, index) in treeSelectedLabels" :key="index" :value="label" severity="secondary" />
    </template>
    <span v-else>{{ emptyPlaceholder }}</span>
  </div>

  <!-- Types sans rendu en lecture (mot de passe, bouton de soumission) -->
  <span v-else-if="['password', 'password_repeated', 'submit'].includes(field.type)"></span>

  <!-- Repli générique -->
  <span v-else>
    {{ isEmpty(value) ? emptyPlaceholder : typeof value === 'object' ? JSON.stringify(value) : value }}
  </span>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import Tag from 'primevue/tag';
import FileView from '@/hbkthemes/views/Entity/fields/FileView.vue';
import type { EntityFormFieldInterface } from '@/types';
import type { TreeNode } from 'primevue/treenode';

const props = defineProps<{
  field: EntityFormFieldInterface;
  value: any;
}>();

const emptyPlaceholder = '—';

const isEmpty = (value: any): boolean => {
  return value === null || value === undefined || value === '';
};

/**
 * Résout le libellé d'une option (select / multiselect / checkboxes) à partir de sa valeur technique.
 */
const optionLabel = (rawValue: any): string | null => {
  const option = props.field.options?.find((opt) => opt.value === rawValue);
  return option ? option.label : null;
};

/**
 * Résout le libellé d'affichage d'une entité liée (entity_select / entities_select).
 * Priorité : `title` (convention BaseDto::getTitle()), puis les `display_fields`
 * configurés sur la référence, puis l'identifiant.
 */
const relationLabel = (item: any): string | null => {
  if (!item || typeof item !== 'object') return null;
  if (item.title) return item.title;
  const displayFields = props.field.reference?.display_fields;
  if (displayFields && displayFields.length > 0) {
    const separator = props.field.reference?.separator ?? ' ';
    const parts = displayFields.map((f) => item[f]).filter((part) => part !== undefined && part !== null);
    if (parts.length > 0) return parts.join(separator);
  }
  return item.id !== undefined ? String(item.id) : null;
};

/**
 * Libellés des nœuds cochés d'un champ `tree`, à partir de `selectionKeys` et de `tree_data`.
 */
const treeSelectedLabels = computed((): string[] => {
  const selectionKeys = props.value as Record<string, { checked?: boolean }> | null | undefined;
  const treeData = props.field.tree_data as TreeNode[] | undefined;
  if (!selectionKeys || !treeData) return [];
  const labels: string[] = [];
  const walk = (nodes: TreeNode[]) => {
    nodes.forEach((node) => {
      if (node.key !== undefined && selectionKeys[node.key]?.checked) {
        labels.push(node.label ?? String(node.key));
      }
      if (node.children) walk(node.children);
    });
  };
  walk(treeData);
  return labels;
});
</script>
