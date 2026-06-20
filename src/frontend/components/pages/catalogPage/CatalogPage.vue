<script>
import GroupsBar from '../../shared/ui/groups-bar/GroupsBar.vue';
import ProductsSection from '../../shared/ui/products-sectoin/ProductsSection.vue';
import Modal from '../../shared/ui/modal-window/Modal.vue';
import styles from './CatalogPage.module.css';

export default {
  components: {
    GroupsBar,
    ProductsSection,
    Modal,
  },

  setup() {
    return {
      styles
    }
  },

  data() {
    return {
      isModalOpen: false,
      modalContent: null,
    }
  },

  methods: {
    openModal(item) {
      this.isModalOpen = true;
      this.modalContent = item;
    },

    closeModal() {
      this.isModalOpen = false;
    }
  }
}

</script>

<template>
  <main :class="styles.main">
    <GroupsBar />
    <ProductsSection :open-modal="openModal"/>
    <Modal :is-open="isModalOpen" :close-modal="closeModal" :item="modalContent"/>
  </main>
</template>