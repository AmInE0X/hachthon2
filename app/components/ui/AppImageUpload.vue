<template>
  <div class="flex flex-col gap-4">
    <!-- Image Preview Area -->
    <div 
      class="border-2 border-dashed rounded-xl flex items-center justify-center overflow-hidden bg-base-200 transition-colors"
      :class="[
        aspectClass,
        isHovering ? 'border-primary bg-primary/5' : 'border-base-300'
      ]"
      @dragover.prevent="isHovering = true"
      @dragleave.prevent="isHovering = false"
      @drop.prevent="handleDrop"
    >
      <img v-if="previewUrl" :src="previewUrl" class="w-full h-full object-cover" />
      
      <div v-else class="text-center p-6 pointer-events-none opacity-60">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p class="text-sm font-medium">Drop an image here</p>
        <p class="text-xs">or click browse</p>
      </div>
    </div>

    <!-- Hidden Input & Upload Actions -->
    <div class="flex items-center gap-3">
      <input 
        type="file" 
        ref="fileInput" 
        accept="image/*" 
        class="hidden" 
        @change="handleFileSelected"
      />
      
      <UiAppButton 
        variant="secondary" 
        size="sm" 
        outline 
        @click="$refs.fileInput.click()"
        :disabled="loading"
      >
        Choose File
      </UiAppButton>

      <UiAppButton 
        v-if="selectedFile && !previewUrl.startsWith('http')"
        variant="primary" 
        size="sm" 
        :loading="loading"
        @click="processUpload"
      >
        Upload Now
      </UiAppButton>

      <UiAppButton 
        v-if="previewUrl"
        variant="error" 
        size="sm" 
        ghost
        :disabled="loading"
        @click="clearImage"
      >
        Clear
      </UiAppButton>
    </div>

    <!-- Error Label -->
    <span v-if="error" class="text-error text-sm">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStorage } from '../../composables/useStorage';
import { useToast } from '../../composables/useToast';

const props = withDefaults(defineProps<{
  bucket?: string;
  initialImage?: string;
  aspectRatio?: 'square' | 'video' | 'auto';
}>(), {
  bucket: 'public-images',
  aspectRatio: 'video'
});

const emit = defineEmits(['uploaded', 'cleared']);

const { uploadImage, loading, error } = useStorage();
const { success: toastSuccess, error: toastError } = useToast();

const fileInput = ref<HTMLInputElement | null>(null);
const selectedFile = ref<File | null>(null);
const previewUrl = ref(props.initialImage || '');
const isHovering = ref(false);

const aspectClass = computed(() => {
  if (props.aspectRatio === 'square') return 'aspect-square max-w-[200px] rounded-full';
  if (props.aspectRatio === 'video') return 'aspect-video w-full';
  return 'h-48 w-full';
});

const handleFile = (file: File) => {
  if (!file.type.startsWith('image/')) {
    toastError('Please select a valid image file');
    return;
  }
  selectedFile.value = file;
  previewUrl.value = URL.createObjectURL(file);
};

const handleFileSelected = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    handleFile(target.files[0]);
  }
};

const handleDrop = (event: DragEvent) => {
  isHovering.value = false;
  if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
    handleFile(event.dataTransfer.files[0]);
  }
};

const processUpload = async () => {
  if (!selectedFile.value) return;
  
  const result = await uploadImage(props.bucket, selectedFile.value);
  if (result) {
    previewUrl.value = result.url; // Use remote URL now
    toastSuccess('Image uploaded successfully!');
    emit('uploaded', result.url, result.path);
  }
};

const clearImage = () => {
  selectedFile.value = null;
  previewUrl.value = '';
  if (fileInput.value) fileInput.value.value = '';
  emit('cleared');
};
</script>
