<script>
import useCatalogStore from './components/shared/stores/catalogStore';
import { mapState, mapActions } from 'pinia';
import CatalogPage from './components/pages/catalogPage/CatalogPage.vue';

export default {
  components: {
    CatalogPage
  },
  data() {
    return {
      error: null
    }
  },

  computed: {
    ...mapState(useCatalogStore, ['isCatalogLoaded']),
  },

  methods: {
    ...mapActions(useCatalogStore, ['updateCatalogItems']),
  },
  async mounted() {
    try {
      const result = await window.electronAPI.getCatalog();
      this.updateCatalogItems(result);
    } catch (err) {
      this.error = err;
      console.log('Failed to load catalog:', err);
    }
  }
}

</script>

<template>
  <div>
    <div v-if="!isCatalogLoaded">Загрузка...</div>
    <CatalogPage
      v-else-if="isCatalogLoaded"
    />
  </div>
</template>