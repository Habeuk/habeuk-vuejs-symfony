<template>
  <div v-if="loading" class="text-sm text-surface-400">Chargement du fichier…</div>
  <a
    v-else-if="file"
    :href="file.url_default"
    target="_blank"
    rel="noopener"
    class="inline-flex items-center gap-2 border border-surface-200 rounded-lg p-2 hover:bg-surface-50 transition-colors max-w-xs">
    <img v-if="isImage" :src="file.url_default" :alt="file.name" class="w-12 h-12 object-cover rounded" />
    <FileIcon v-else class="w-6 h-6 text-surface-400 shrink-0" />
    <span class="text-sm truncate">{{ file.name }}</span>
  </a>
  <span v-else class="text-surface-400">—</span>
</template>
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { File as FileIcon } from '@lucide/vue';
import rootAxios from '@/configs/rootAxiosBody';

const props = defineProps<{
  fileId: number | string;
}>();

interface LoadedFile {
  name: string;
  url_default: string;
}

const loading = ref(true);
const file = ref<LoadedFile | null>(null);

const isImage = computed(() => {
  if (!file.value) return false;
  return /\.(png|jpe?g|gif|webp|svg)$/i.test(file.value.name ?? '');
});

onMounted(() => {
  rootAxios
    .get('/api/file/load/' + props.fileId)
    .then((res) => {
      const data = res.data as { name: string; url_default: string } | undefined;
      if (data) {
        file.value = { name: data.name, url_default: data.url_default };
      }
    })
    .catch(() => {
      file.value = null;
    })
    .finally(() => {
      loading.value = false;
    });
});
</script>
