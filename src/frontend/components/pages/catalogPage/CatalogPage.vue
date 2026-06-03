<script setup lang="ts">
import { ref } from 'vue';
import type { CatalogItem } from '../../../types';
import GroupsBar from '../../shared/ui/groups-bar/GroupsBar.vue';
import ProductsSection from '../../shared/ui/products-sectoin/ProductsSection.vue';
import styles from './CatalogPage.module.css';
import Modal from '../../shared/ui/modal-window/Modal.vue';

let isModalOpen = ref<boolean>(false);
let modalContent = ref<CatalogItem | null>(null);

const openModal = (item: CatalogItem) => {
  isModalOpen.value = true;
  modalContent.value = item;
}
const closeModal = () => {
  isModalOpen.value = false;
}
</script>

<template>
  <main :class="styles.main">
    <GroupsBar />
    <ProductsSection :open-modal="openModal"/>
    <Modal :is-open="isModalOpen" :close-modal="closeModal" :item="modalContent"/>
  </main>
</template>