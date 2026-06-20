<script>
import styles from './Modal.module.css';

export default {
  setup() {
    return {
      styles,
    }
  },

  props: {
    isOpen: {
      type: Boolean,
      required: true,
    },
    item: {
      type: {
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
      required: true,
    },
    closeModal: {
      type: Function,
      required: true,
    }
  },

  methods: {
    handleEscape(event) {
      event.stopPropagation();
      if (event.key === 'Escape' && this.isOpen) this.closeModal();
    }
  },

  mounted() {
    window.addEventListener('keydown', this.handleEscape);
  },

  unmounted() {
    window.removeEventListener('keydown', this.handleEscape);
  }
}
</script>

<template>

  <div v-if="isOpen" :class="styles.overlay" @click="closeModal">
    <div v-if="isOpen" :class="styles.modalWindow" @click.stop>
      <h2 :class="styles.modalTitle">{{ item.product.name }}</h2>
      <p v-if="item?.product.description">{{ item.product.description }}</p>
      <p v-if="item?.product.weight">Вес: {{ item.product.weight }} {{ item.product.unitType }}</p>
      <p :class="styles.modalPrice">Цена: {{ item.product.price / 100 }} рублей</p>
    </div>
  </div>

</template>