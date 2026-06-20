<script>
import styles from './ProductsSection.module.css';
import ProductItem from '../product/ProductItem.vue';
import GroupItem from '../group-item/GroupItem.vue';
import SearchInput from '../search-input/SearchInput.vue';
import useCatalogStore from '../../stores/catalogStore';
import { mapState, mapActions } from 'pinia';

export default {

  components: {
    ProductItem,
    GroupItem,
    SearchInput,
  },

  setup() {
    return {
      styles,
    }
  },

  props: {
    openModal: {
      type: Function,
      required: false,
    }
  },

  computed: {
    ...mapState(useCatalogStore, ['filteredProducts']),
  },

  methods: {
    ...mapActions(useCatalogStore, ['filterChangeHandler']),
  }

}
</script>

<template>

  <section :class="styles.mainSection">

    <SearchInput :open-modal="openModal"/>

    <div v-if="filteredProducts.groups.length > 0">
      <h2 :class="styles.sectionTitle">Подкатегории</h2>
      <div :class="styles.groupSection">
        <GroupItem v-for="group in filteredProducts.groups" :key="group.id" :item="group" :callback="filterChangeHandler" />
      </div>
      <div :class="styles.border"></div>
    </div>

    <div v-if="filteredProducts.items.length > 0">
      <h2 :class="styles.sectionTitle">Товары</h2>
      <div :class="styles.itemsSection">
        <ProductItem v-for="item in filteredProducts.items" :key="item.id" :item="item" :openModal="openModal" />
      </div>
    </div>
    <h2 v-else :class="styles.sectionTitle">Ничего не найдено :с</h2>

  </section>

</template>