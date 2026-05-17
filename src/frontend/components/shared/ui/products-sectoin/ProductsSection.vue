<script setup lang="ts">
import styles from './ProductsSection.module.css';
import type { ProductsSectionProps } from './types';
import ProductItem from '../product/ProductItem.vue';
import GroupItem from '../group-item/GroupItem.vue';
import SearchInput from '../search-input/SearchInput.vue';
import type { CatalogItem, TGroup } from '../../../../types';
import { computed, watch } from 'vue';

const {
  items,
  subGroups,
  filter,
  callback,
  openModal
} = defineProps<ProductsSectionProps>();

const output = computed<{
  items: CatalogItem[]
  groups: TGroup[],
}>(() => ({ items: [], groups: [] }));

const updateOutput = () => {
  if (!filter) {
    output.value.items = items;
    output.value.groups = [];
  } else {
    output.value.items = items.filter(item => item.idGroup === filter);
    output.value.groups = subGroups.filter(group => group.idParent === filter);
  }
}

updateOutput();

watch([() => filter], () => {
  updateOutput();
}, { deep: true });

</script>

<template>

  <section :class="styles.mainSection">

    <SearchInput :items="items" :open-modal="openModal"/>

    <div v-if="output.groups.length > 0">
      <h2 :class="styles.sectionTitle">Подкатегории</h2>
      <div :class="styles.groupSection">
        <GroupItem v-for="group in output.groups" :key="group.id" :item="group" :callback="callback" />
      </div>
      <div :class="styles.border"></div>
    </div>

    <div v-if="output.items.length > 0">
      <h2 :class="styles.sectionTitle">Товары</h2>
      <div :class="styles.itemsSection">
        <ProductItem v-for="item in output.items" :key="item.id" :item="item" :openModal="openModal" />
      </div>
    </div>
    <h2 v-else :class="styles.sectionTitle">Ничего не найдено :с</h2>

  </section>

</template>