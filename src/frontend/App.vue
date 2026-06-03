<script setup lang="ts">
import { onMounted, ref } from 'vue';
import CatalogPage from './components/pages/catalogPage/CatalogPage.vue';
import useCatalogStore from './components/shared/stores/catalogStore.ts';
import { storeToRefs } from 'pinia';

const store = useCatalogStore();
const { isCatalogLoaded } = storeToRefs(store);
const { updateCatalogItems } = store;
const error = ref<unknown | null>(null);

onMounted(async () => {
  try {
    const result = await window.electronAPI.getCatalog();
    updateCatalogItems(result);
  } catch (err) {
    error.value = err;
    console.log('Failed to load catalog:', err);
  }
});
</script>

<template>
  <div v-if="!isCatalogLoaded">Загрузка...</div>
  <CatalogPage
    v-else-if="isCatalogLoaded"
  />
</template>