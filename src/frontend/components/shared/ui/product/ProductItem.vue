<script>
import styles from './ProductItem.module.css';

export default {
  setup() {
    return {
      styles,
    }
  },

  props: {
    item: {
      id: Number,
      idGroup: Number | null,
      product: {
        id: Number,
        name: String,
        price: Number,
        description: {
          type: String,
          required: false,
        },
        weight: {
          type: Number,
          required: false,
        },
        unitType: {
          type: String,
          required: false,
        },
      }
    },
    openModal: {
      type: Function,
      required: true,
    }
  }
}
</script>

<template>
  <article :class="styles.itemCard" @click="openModal(item)">
    <h3 :class="styles.cardTitle">{{ item.product.name }}</h3>
    <span :class="styles.cardPrice">Цена: {{ item.product.price / 100 }} рублей</span>
  </article>
</template>