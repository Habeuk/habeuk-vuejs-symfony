<template>
  <div>
    <HeaderPage />
    <Card class="mb-8 max-w-xl">
      <template #title>Confirmer la suppression</template>
      <template #content>
        <div class="min-h-40 relative">
          <div v-if="loadingEntity" class="flex items-center justify-center gap-3 py-12">
            <ProgressSpinner style="width: 50px; height: 50px" />
            <span class="text-surface-500">Chargement...</span>
          </div>

          <div v-else-if="loadError" class="card bg-transparent">
            <Message closable severity="error">
              <template #icon><TriangleAlert class="w-4 h-4" /></template>
              <div>Ce contenu n'est plus disponible ou vous ne disposez pas des droits nécessaires pour y accéder.</div>
            </Message>
          </div>

          <div v-else class="flex flex-col gap-4">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-full bg-danger-50 flex items-center justify-center shrink-0">
                <Trash2 class="w-6 h-6 text-danger-600" />
              </div>
              <div>
                <p>
                  Êtes-vous certain de vouloir supprimer
                  <span class="font-semibold">{{ entityTitle }}</span>
                  ?
                </p>
                <p class="text-sm text-danger-600 mt-1">Cette action est irréversible.</p>
              </div>
            </div>

            <Message v-if="request_error" severity="error" :closable="false">
              <template #icon><TriangleAlert class="w-4 h-4" /></template>
              <div v-if="request_error.error?.data?.detail" v-html="request_error.error.data.detail"></div>
              <div v-else>La suppression a échoué.</div>
            </Message>

            <div class="flex justify-end gap-3 flex-wrap">
              <Button label="Annuler" severity="secondary" variant="outlined" :disabled="loading" @click="goToList" />
              <Button label="Supprimer" severity="danger" :loading="loading" @click="confirmAndDelete">
                <template #icon><Trash2 class="w-4 h-4" /></template>
              </Button>
            </div>
          </div>
        </div>
      </template>
    </Card>
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { Trash2, TriangleAlert } from '@lucide/vue';
import Card from 'primevue/card';
import Button from 'primevue/button';
import Message from 'primevue/message';
import ProgressSpinner from 'primevue/progressspinner';
import HeaderPage from '@/hbkthemes/components/HeaderPage.vue';
import { useEntity } from '@/hbkthemes/views/Entity/useEntity';
import type { BaseEntity } from '@/types';

const props = defineProps<{
  customEntityName?: string;
  customEntityId?: number;
}>();

const router = useRouter();
const { entityName, loading, request_error, loadEntity, deleteEntity } = useEntity(props.customEntityName, props.customEntityId);

const loadingEntity = ref(true);
const loadError = ref(false);
const entity = ref<BaseEntity | null>(null);
const entityTitle = computed(() => (entity.value?.title as string | undefined) ?? entity.value?.id ?? '');

onMounted(async () => {
  try {
    entity.value = await loadEntity();
  } catch (error) {
    console.error('EntityDelete loadEntity error', error);
    loadError.value = true;
  } finally {
    loadingEntity.value = false;
  }
});

const goToList = () => {
  router.push('/entity-collection/' + entityName.value + '/list');
};

const confirmAndDelete = async () => {
  try {
    await deleteEntity();
    goToList();
  } catch (error) {
    console.error('EntityDelete deleteEntity error', error);
  }
};
</script>
