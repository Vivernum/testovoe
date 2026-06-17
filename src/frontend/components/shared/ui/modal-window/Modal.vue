<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import styles from './Modal.module.css';
import type { ModalWindowProps } from './types';

const { isOpen, item, closeModal } = defineProps<ModalWindowProps>();

const handleEscape = (event: KeyboardEvent) => {
  event.stopPropagation();
  if (event.key === 'Escape' && isOpen) closeModal();
};

onMounted(() => {
  window.addEventListener('keydown', handleEscape);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleEscape);
});

</script>

<template>

  <div v-if="isOpen" :class="styles.overlay" @click="closeModal">
    <div v-if="isOpen" :class="styles.modalWindow" @click.stop>
      <h2 :class="styles.modalTitle">{{ item!.product.name }}</h2>
      <p v-if="item?.product.description">{{ item!.product.description }}</p>
      <p v-if="item?.product.weight">Вес: {{ item!.product.weight }} {{ item!.product.unitType }}</p>
      <p :class="styles.modalPrice">Цена: {{ item!.product.price / 100 }} рублей</p>
    </div>
  </div>

</template>