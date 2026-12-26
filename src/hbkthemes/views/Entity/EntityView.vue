<template>
  <div>
    <HeaderPage>
      <template #actions>
        <div v-if="!loading && entityFormFields.length > 0" class="flex gap-3 flex-wrap">
          <Button label="Retour à la liste" severity="secondary" variant="outlined" @click="goToList">
            <template #icon><ArrowLeft class="w-4 h-4" /></template>
          </Button>
          <Button label="Modifier" severity="primary" @click="goToEdit">
            <template #icon><Pencil class="w-4 h-4" /></template>
          </Button>
        </div>
      </template>
    </HeaderPage>
    <Card class="mb-8">
      <template #title>Détail de la fiche</template>
      <template #content>
        <div class="min-h-80 relative">
          <div v-if="loading" class="flex items-center justify-center gap-3 py-16">
            <ProgressSpinner style="width: 60px; height: 60px" />
            <span class="text-lg text-surface-500">Chargement...</span>
          </div>

          <div v-else-if="request_error" class="card bg-transparent">
            <Message closable severity="error">
              <template #icon><TriangleAlert class="w-4 h-4" /></template>
              <div
                v-if="request_error.error && request_error.error.data && request_error.error.data.detail"
                v-html="request_error.error.data.detail"></div>
              <div v-else>Une erreur est survenue lors du chargement de la fiche.</div>
            </Message>
          </div>

          <dl v-else class="divide-y divide-surface-200">
            <div v-for="field in displayableFields" :key="field.name" class="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt class="font-medium text-surface-500">{{ field.label }}</dt>
              <dd class="sm:col-span-2">
                <EntityFieldValue :field="field" :value="formData ? formData[field.name] : undefined" />
              </dd>
            </div>
          </dl>
        </div>
      </template>
    </Card>
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowLeft, Pencil, TriangleAlert } from '@lucide/vue';
import Card from 'primevue/card';
import Button from 'primevue/button';
import Message from 'primevue/message';
import ProgressSpinner from 'primevue/progressspinner';
import HeaderPage from '@/hbkthemes/components/HeaderPage.vue';
import EntityFieldValue from '@/hbkthemes/views/Entity/fields/EntityFieldValue.vue';
import { useEntity } from '@/hbkthemes/views/Entity/useEntity';

const props = defineProps<{
  customEntityName?: string;
  customEntityId?: number;
}>();

const router = useRouter();
const { entityName, entityId, entityFormFields, loading, request_error, loadFieldsAndEntity, getFormData } = useEntity(
  props.customEntityName,
  props.customEntityId,
);

const formKey = ref<string | null>(null);
const formData = computed(() => (formKey.value ? getFormData(formKey.value) : null));

/**
 * Types de champ sans contenu affichable en lecture seule (mot de passe, bouton de soumission).
 */
const nonDisplayableTypes = ['password', 'password_repeated', 'submit'];
const displayableFields = computed(() => entityFormFields.value.filter((field) => !nonDisplayableTypes.includes(field.type)));

onMounted(async () => {
  try {
    const result = await loadFieldsAndEntity();
    formKey.value = result.formKey;
  } catch (error) {
    console.error('EntityView loadFieldsAndEntity error', error);
  }
});

const goToList = () => {
  router.push('/entity-collection/' + entityName.value + '/list');
};
const goToEdit = () => {
  router.push('/entity-collection/' + entityName.value + '/edit/' + entityId.value);
};
</script>
