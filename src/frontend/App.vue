<script setup lang="ts">
import { onMounted, ref } from 'vue';
import CatalogPage from './components/pages/catalogPage/CatalogPage.vue';
import type { TData } from './types';

const data = ref<TData | null>(null);
const loading = ref(true);
const error = ref<unknown | null>(null);

onMounted(async () => {
  try {
    loading.value = true;
    const result = await window.electronAPI.getCatalog();
    data.value = result;
  } catch (err) {
    error.value = err;
    console.log('Failed to load catalog:', err);
    loading.value = false;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div v-if="loading">Загрузка...</div>
  <CatalogPage
    v-else-if="data"
    :groups="data.groups"
    :items="data.items"
  />
</template>