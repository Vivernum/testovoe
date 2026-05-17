<script setup lang="ts">
import styles from './ProductItem.module.css';
import type { ProductItemProps } from './types';
const {
  item,
  openModal,
} = defineProps<ProductItemProps>();

</script>

<template>
  <article :class="styles.itemCard" @click="openModal(item)">
    <h3 :class="styles.cardTitle">{{ item.product.name }}</h3>
    <span :class="styles.cardPrice">Цена: {{ item.product.price / 100 }} рублей</span>
  </article>
</template>