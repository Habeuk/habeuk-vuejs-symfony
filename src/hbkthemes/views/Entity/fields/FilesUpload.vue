<template>
  <div class="form--file-upload">
    <label :for="field.name" class="block font-medium mb-1">
      {{ field.label }}
      <span v-if="field.required" class="text-red-500">*</span>
    </label>
    <FileUpload
      :id="field.name"
      :name="field.name"
      :multiple="multiple"
      :accept="accept"
      :maxFileSize="maxFileSize"
      :fileLimit="cardinality"
      severity="secondary"
      :required="field.required"
      @select="onSelectedFiles">
      <template #header="{ chooseCallback }">
        <div v-show="multiple || filesToUpload.length == 0" class="flex flex-col w-full mt-2">
          <div class="flex gap-2 flex justify-center mb-3">
            <Button @click="chooseCallback()" severity="info">
              <Images class="w-4 h-4 me-2" />
              {{ multiple ? 'Ajouter des images' : 'Sélectionner une image' }}
            </Button>
          </div>
        </div>
      </template>
      <template #content="{ removeFileCallback }">
        <div class="flex flex-col gap-8 pt-4 content-images">
          <div v-if="filesToUpload.length > 0">
            <div class="flex flex-wrap gap-4 relative item-preview">
              <div
                v-for="(fileToUpload, index) of filesToUpload"
                :key="fileToUpload.fid ?? 'tmp-' + index"
                class="p-2 rounded-border flex flex-col border border-surface items-center gap-1 relative">
                <div
                  v-if="fileToUpload.status === 'error'"
                  class="absolute top-auto left-0 right-0 -bottom-2 py-3 bg-red-100 flex items-center justify-center z-9999 rounded-border">
                  <span class="text-red-600 text-sm font-semibold text-center px-2">
                    {{ fileToUpload.error_message ?? "Erreur lors de l'upload" }}
                  </span>
                </div>
                <div>
                  <img
                    :alt="fileToUpload.description || fileToUpload.name || ''"
                    :src="fileToUpload.objectURL"
                    width="100"
                    height="50"
                    class="p-image-preview object-contain" />
                </div>
                <span class="font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden" :title="fileToUpload.name">
                  {{ fileToUpload.name }}
                </span>

                <small>{{ formatSize(fileToUpload.size ?? 0) }}</small>

                <!-- Texte alternatif (Files::description), enregistré à la sortie du champ. -->
                <div v-if="withDescription && fileToUpload.fid" class="file-description w-full max-w-60">
                  <label :for="descriptionInputId(fileToUpload)" class="block text-xs font-medium mb-1">
                    {{ descriptionLabel }}
                  </label>
                  <InputText
                    :id="descriptionInputId(fileToUpload)"
                    v-model="fileToUpload.description"
                    :placeholder="descriptionPlaceholder"
                    :maxlength="DESCRIPTION_MAX_LENGTH"
                    size="small"
                    class="w-full"
                    @blur="saveDescription(fileToUpload)"
                    @keydown.enter.prevent="saveDescription(fileToUpload)" />
                  <small
                    v-if="fileToUpload.descriptionStatus && fileToUpload.descriptionStatus !== 'idle'"
                    class="description-status block mt-1"
                    :class="descriptionStatusClass(fileToUpload)">
                    {{ descriptionStatusText(fileToUpload) }}
                  </small>
                </div>

                <div class="flex justify-between items-end w-full">
                  <Check
                    v-if="fileToUpload.status === 'done'"
                    class="icon-status w-4 h-4"
                    :class="statusSeverity(fileToUpload)"
                    :title="statusTextUpload(fileToUpload)" />
                  <X
                    v-else-if="fileToUpload.status === 'error'"
                    class="icon-status w-4 h-4"
                    :class="statusSeverity(fileToUpload)"
                    :title="statusTextUpload(fileToUpload)" />
                  <LoaderCircle
                    v-else
                    class="icon-status w-4 h-4 animate-spin"
                    :class="statusSeverity(fileToUpload)"
                    :title="statusTextUpload(fileToUpload)" />
                  <Button
                    @click="onRemoveTemplatingFile(fileToUpload, removeFileCallback, index)"
                    variant="outlined"
                    rounded
                    severity="danger"
                    class="remove-file border-0">
                    <template #icon><Trash2 class="w-4 h-4" /></template>
                  </Button>
                </div>
                <ProgressBar
                  :key="field.name + '-' + index"
                  :value="fileToUpload.uploadProgress"
                  :pt="{
                    value: { class: 'bg-black' },
                  }"
                  class="h-2 bg-success-500"></ProgressBar>
              </div>
            </div>
          </div>
        </div>
      </template>
      <template v-if="filesToUpload.length === 0" #empty>
        <div class="flex items-center justify-center flex-col">
          <CloudUpload class="w-12 h-12" />
          <p class="mt-6 mb-0 font-bold">{{ field.placeholder }}</p>
        </div>
      </template>
    </FileUpload>
    <small v-if="errors.has(field.name)" class="text-red-500 block mt-1">
      {{ errors.get(field.name) }}
    </small>
    <Message v-if="resolv_error[field.name]?.invalid" severity="error" size="small" variant="simple">
      {{ resolv_error[field.name]?.error?.message }}
    </Message>
  </div>
</template>

<script setup lang="ts">
import { Images, Trash2, CloudUpload, Check, X, LoaderCircle } from '@lucide/vue';
import { ref, computed, onMounted } from 'vue';
import FileUpload from 'primevue/fileupload';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Message from 'primevue/message';
import ProgressBar from 'primevue/progressbar';
import rootAxios from '@/configs/rootAxiosBody';
import type { EntityFormFieldInterface } from '@/types';
import type { ApiError } from 'basic_axios/src/ts/interfaces/api';

/**
 * Champ "file_upload" : upload immédiat vers la route du profil d'envoi du champ
 * (POST /api/file-uploader/upload/{upload_profile}, création d'un Files),
 * puis transmission au formulaire de la référence :
 *  - mode simple   : { id }            (ou { id: null } si aucun fichier)
 *  - mode multiple : [{ id }, { id }]  (cardinality -1 ou > 1)
 *
 * Option `with_description` (FilesUploadJsType) : un texte alternatif par fichier,
 * stocké dans Files::$description via POST /api/file/{id}.
 */
interface UploadFile {
  file?: File;
  objectURL?: string;
  status?: 'wait' | 'run' | 'done' | 'error';
  url_serveur?: string;
  fid?: number;
  uploadProgress?: number;
  name?: string;
  size?: number;
  description?: string;
  /** Dernière description enregistrée côté serveur (évite les requêtes inutiles). */
  savedDescription?: string;
  descriptionStatus?: 'idle' | 'saving' | 'saved' | 'error';
  error_message?: string;
}

/**
 * Fichier uploadé (entité Files du bundle FileUploader).
 *
 * Champs stockés en base (exposés via #[Groups]) + champs calculés
 * ajoutés par FilesNormalizer.
 */
interface FileEntity {
  /** Identifiant technique. */
  id: number;

  /** Nom du fichier sur le disque (renommé par Vich). */
  fileName: string | null;

  /** Nom original du fichier (celui de l'utilisateur). */
  originalName: string | null;

  /** Taille en octets. */
  fileSize: number | null;

  /** Type MIME (ex. "image/avif", "application/pdf"). */
  mimeType: string | null;

  /** Type métier ('image', 'document', 'gallery'…). */
  type: string | null;

  /** true si le fichier est privé (accès restreint). */
  privateAccess: boolean;

  /** URL relative (ex. "/uploads/public/..."), calculée par le normalizer. */
  url_relative: string | null;

  /** URL absolue (base_url + url_relative), calculée par le normalizer. */
  url_absolute: string | null;
  description: string | null;
}
type FileReference = { id: number | null };
/** Réponse de POST /api/file-uploader/upload/{profil}. */
interface UploadResponse {
  fid: number;
  url: string;
  name: string;
}

type FieldErrorState = { invalid?: boolean; error?: { message?: string } } | undefined;

const props = defineProps<{
  field: EntityFormFieldInterface;
  modelValue: unknown;
  errors: Map<string, string>;
  resolv_error: Record<string, FieldErrorState>;
}>();
const emit = defineEmits(['update:modelValue']);

const DESCRIPTION_MAX_LENGTH = 255;
const DEFAULT_MAX_FILE_SIZE = 1000000;

const filesToUpload = ref<UploadFile[]>([]);
const multiple = computed<boolean>(() => props.field.cardinality === -1 || props.field.cardinality > 1);
const cardinality = computed<number | undefined>(() => (props.field.cardinality === -1 ? undefined : props.field.cardinality));
const accept = computed<string>(() => (typeof props.field.accept === 'string' && props.field.accept !== '' ? props.field.accept : 'image/*'));
const maxFileSize = computed<number>(() => parseSize(props.field.max_size) ?? DEFAULT_MAX_FILE_SIZE);
/** Profil d'envoi (FilesUploadJsType « profile ») : mêmes règles côté serveur. */
const uploadProfile = computed<string | null>(() =>
  typeof props.field.upload_profile === 'string' && props.field.upload_profile !== '' ? props.field.upload_profile : null,
);
const withDescription = computed<boolean>(() => props.field.with_description === true);
const descriptionLabel = computed<string>(() =>
  typeof props.field.description_label === 'string' && props.field.description_label !== '' ? props.field.description_label : 'Texte alternatif',
);
const descriptionPlaceholder = computed<string>(() =>
  typeof props.field.description_placeholder === 'string' ? props.field.description_placeholder : '',
);

/**
 * Convertit une taille Symfony ("10M", "500k", "1000000") en octets.
 */
function parseSize(value: unknown): number | null {
  if (typeof value === 'number' && value > 0) return value;
  if (typeof value !== 'string') return null;
  const match = /^(\d+(?:\.\d+)?)\s*([kKmMgG]?)i?$/.exec(value.trim());
  if (!match) return null;
  const units: Record<string, number> = { '': 1, k: 1000, m: 1000 ** 2, g: 1000 ** 3 };
  return Math.round(parseFloat(match[1] ?? '0') * (units[(match[2] ?? '').toLowerCase()] ?? 1));
}

/**
 * Transmet au formulaire la référence des fichiers uploadés avec succès.
 */
const emitValue = (): void => {
  const fids = filesToUpload.value.filter((item) => item.status === 'done' && typeof item.fid === 'number').map((item) => item.fid as number);
  if (multiple.value) {
    emit(
      'update:modelValue',
      fids.map((id) => ({ id })),
    );
  } else {
    emit('update:modelValue', { id: fids[0] ?? null } satisfies FileReference);
  }
};

const onRemoveTemplatingFile = (uplFile: UploadFile, removeFileCallback: (index: number) => void, index: number) => {
  const removeInDisplay = () => {
    removeFileCallback(index);
    filesToUpload.value.splice(index, 1);
    emitValue();
  };
  // remove file from serveur.
  uplFile.status = 'run';
  if (uplFile.fid === null || uplFile.fid === undefined) {
    removeInDisplay();
    return;
  }
  rootAxios
    .delete('/api/file/delete/' + uplFile.fid)
    .then(() => {
      removeInDisplay();
    })
    .catch(() => {
      uplFile.status = 'error';
    });
};

const onSelectedFiles = (event: { files: File[] }): void => {
  if (!multiple.value) {
    filesToUpload.value = [];
  }
  const known = new Set(filesToUpload.value.map((item) => item.file));
  event.files.forEach((file: File) => {
    // PrimeVue renvoie toute la sélection en mode multiple : on ignore les fichiers déjà listés.
    if (known.has(file)) return;
    filesToUpload.value.push({
      file: file,
      status: 'wait',
      objectURL: (file as File & { objectURL?: string }).objectURL,
      uploadProgress: 0,
      name: file.name,
      size: file.size,
      description: '',
      savedDescription: '',
      descriptionStatus: 'idle',
    });
  });
  uploadFiles();
};

const uploadFiles = (): void => {
  const profile = uploadProfile.value;
  const url = profile !== null ? `/api/file-uploader/upload/${encodeURIComponent(profile)}` : null;
  const uploadFile = (index: number) => {
    const nextIndex = index + 1;
    const fileToUpload = filesToUpload.value[index];
    if (!fileToUpload) {
      return;
    }
    if (fileToUpload.status !== 'wait' || !fileToUpload.file) {
      uploadFile(nextIndex);
      return;
    }
    if (url === null) {
      fileToUpload.status = 'error';
      fileToUpload.error_message = "Aucun profil d'envoi n'est défini pour ce champ.";
      uploadFile(nextIndex);
      return;
    }
    fileToUpload.status = 'run';
    rootAxios
      .postFile<UploadResponse>(url, fileToUpload.file, (percent) => {
        fileToUpload.uploadProgress = percent;
      })
      .then((response) => {
        if (response.data) {
          fileToUpload.status = 'done';
          fileToUpload.url_serveur = response.data.url;
          fileToUpload.fid = response.data.fid;
          fileToUpload.name = response.data.name;
          emitValue();
        } else {
          fileToUpload.status = 'error';
        }
        uploadFile(nextIndex);
      })
      .catch((error: ApiError) => {
        console.error('Upload error', error.error);
        console.error('Upload error2', error.error?.data);
        if (error.error?.data.error) {
          fileToUpload.error_message = error.error.data.error;
        } else {
          fileToUpload.error_message = error.statusText ?? 'Erreur inconnue';
        }
        fileToUpload.status = 'error';
        uploadFile(nextIndex);
      });
  };
  uploadFile(0);
};

const descriptionInputId = (file: UploadFile): string => `${props.field.name}_description_${file.fid}`;

/**
 * Enregistre le texte alternatif du fichier s'il a changé.
 */
const saveDescription = (file: UploadFile): void => {
  if (!withDescription.value || typeof file.fid !== 'number') return;
  const description = (file.description ?? '').trim().slice(0, DESCRIPTION_MAX_LENGTH);
  if (description === (file.savedDescription ?? '')) return;
  file.descriptionStatus = 'saving';
  rootAxios
    .post('/api/file/' + file.fid, { description: description === '' ? null : description })
    .then(() => {
      file.description = description;
      file.savedDescription = description;
      file.descriptionStatus = 'saved';
    })
    .catch(() => {
      file.descriptionStatus = 'error';
    });
};

const descriptionStatusText = (file: UploadFile): string => {
  if (file.descriptionStatus === 'saving') return 'Enregistrement…';
  if (file.descriptionStatus === 'saved') return 'Enregistré';
  if (file.descriptionStatus === 'error') return "Échec de l'enregistrement";
  return '';
};
const descriptionStatusClass = (file: UploadFile): string => {
  if (file.descriptionStatus === 'saved') return 'success';
  if (file.descriptionStatus === 'error') return 'danger';
  return 'warning';
};

const formatSize = (bytes: number): string => {
  const k = 1024;
  const dm = 3;
  const sizes = ['o', 'Ko', 'Mo', 'Go', 'To'];
  if (bytes === 0) {
    return `0 ${sizes[0]}`;
  }
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const formattedSize = parseFloat((bytes / Math.pow(k, i)).toFixed(dm));
  return `${formattedSize} ${sizes[i]}`;
};
const statusTextUpload = (file: UploadFile) => {
  if (file.status === 'done') {
    return 'Uploadé';
  } else if (file.status === 'error') {
    return 'Erreur';
  } else {
    return 'En attente';
  }
};
const statusSeverity = (file: UploadFile) => {
  if (file.status === 'done') {
    return 'success';
  } else if (file.status === 'error') {
    return 'danger';
  } else {
    return 'warning';
  }
};

/**
 * Identifiants des fichiers déjà liés : { id }, [{ id }, …], ou identifiants bruts.
 */
const initialFifes = (value: unknown | undefined): FileEntity[] => {
  if (value === undefined) return [];
  const items = Array.isArray(value) ? value : [value];
  return items;
};

/**
 * Recupere les fichiers déjà liés au champ (édition) et leur description.
 */
const loadDefaultDatas = () => {
  // En principe, on optient direment le json de l'image ou des images.
  const filesFromServeur = initialFifes(props.modelValue);
  if (filesFromServeur.length === 0) return;

  filesFromServeur.forEach((file) => {
    if (typeof file.id === 'number') {
      const loaded: UploadFile = {
        name: file.fileName ?? file.originalName ?? 'fichier',
        size: file.fileSize ?? 0,
        status: 'done',
        objectURL: file.url_absolute ?? file.url_relative ?? '',
        fid: file.id,
        description: file.description ?? '',
      };
      filesToUpload.value.push(loaded);
    }
  });
};
onMounted(() => {
  loadDefaultDatas();
});
</script>
<style lang="scss">
.form--file-upload {
  .p-fileupload-advanced {
    border: none;
  }
  .p-fileupload-header {
    padding-inline: 0;
  }
  .p-fileupload-content {
    border: 1px dashed #ccc;
    .p-image-preview {
      width: 150px;
      height: 100px;
      object-fit: contain;
      border-radius: 5px 5px 0 0;
    }
    .p-progressbar {
      position: absolute;
      left: 0px;
      top: auto;
      right: 0px;
      bottom: -5px;
      max-width: calc(100%);
      background-color: var(--p-gray-300);
    }
    .p-progressbar-value {
      max-width: 100%;
    }
  }
  .p-fileupload {
    padding: 0rem 2rem 2rem;
  }
  .item-preview {
    .remove-file {
      position: absolute;
      top: -8px;
      right: -8px;
      left: auto;
      bottom: auto;
      opacity: 0.7;
      &:hover {
        opacity: 1;
      }
    }
    .description-status {
      &.success {
        color: var(--p-success-500);
      }
      &.danger {
        color: var(--p-danger-500);
      }
      &.warning {
        color: var(--p-warning-500);
      }
    }
    .icon-status {
      position: absolute;
      bottom: -6px;
      z-index: 99;
      left: auto;
      right: 0;
      &.success {
        color: var(--p-success-500);
      }
      &.danger {
        color: var(--p-danger-500);
      }
      &.warning {
        color: var(--p-warning-500);
      }
    }
  }
}
</style>
