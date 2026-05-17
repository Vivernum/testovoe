<script setup lang="ts">
import { ref } from 'vue';
import type { CatalogItem, TFilteredGroups } from '../../../types';
import GroupsBar from '../../shared/ui/groups-bar/GroupsBar.vue';
import ProductsSection from '../../shared/ui/products-sectoin/ProductsSection.vue';
import styles from './CatalogPage.module.css';
import type { CatalogPageProps } from './types';
import Modal from '../../shared/ui/modal-window/Modal.vue';

const { groups, items } = defineProps<CatalogPageProps>();
const { catalogs, subGroups }: TFilteredGroups = {
  catalogs: [],
  subGroups: [],
};

let filter = ref<number | null>(null);
let isModalOpen = ref<boolean>(false);
let modalContent = ref<CatalogItem | null>(null);

const openModal = (item: CatalogItem) => {
  isModalOpen.value = true;
  modalContent.value = item;
}
const closeModal = () => {
  isModalOpen.value = false;
}

groups.forEach((group) => {
  group.idParent === null ? catalogs.push(group) : subGroups.push(group);
});

const clickHandler = (value: number | null) => {
  filter.value = value;
}

</script>

<template>
  <main :class="styles.main">
    <GroupsBar :catalogs="catalogs" :callback="clickHandler"/>
    <ProductsSection :items="items" :sub-groups="subGroups" :filter="filter" :callback="clickHandler" :open-modal="openModal"/>
    <Modal :is-open="isModalOpen" :close-modal="closeModal" :item="modalContent"/>
  </main>
</template>