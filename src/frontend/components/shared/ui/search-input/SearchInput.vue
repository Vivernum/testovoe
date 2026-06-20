<script>
import styles from './SearchInput.module.css';
import useCatalogStore from '../../stores/catalogStore';
import { mapState, mapActions } from 'pinia';

export default {
  setup() {
    return {
      styles,
    }
  },

  props: {
    openModal: {
      type: Function,
      required: true,
    }
  },

  data() {
    return {
      isDropdownOpen: false,
    }
  },

  computed: {
    ...mapState(useCatalogStore, ['filteredItems']),
    showDropdown() {
      return this.filteredItems.length > 0 && this.isDropdownOpen;
    }
  },

  methods: {
    ...mapActions(useCatalogStore, ['setSearchQuery']),
    handleInput(event) {
      this.setSearchQuery(event.target.value);
      this.isDropdownOpen = true;
    },

    selectItem(item) {
      this.setSearchQuery(item);
      this.isDropdownOpen = false;
    },

    handleKeyDown(event) {
      if (event.key === 'Escape') {
        this.isDropdownOpen = false;
      }
    }
  }
}
</script>

<template>

  <div :class="styles.searchWrapper">
    <div :class="styles.inputContainer">
      <input
      type="text"
      :class="styles.input"
      :placeholder="'Search'"
      @input="handleInput"
      @keydown="handleKeyDown"
      >
    </div>
    <Transition name="dropdown">
        <div v-if="showDropdown" :class="styles.dropdown">
          <ul :class="styles.dropdownList">
            <li
              v-for="item in filteredItems"
              :key="item.id"
              :class="styles.dropdownItem"
              @mousedown.prevent="selectItem(item.product.name)"
              @click="openModal(item)"
            >
              {{ item.product.name }}
            </li>
          </ul>

          <div :class="styles.dropdownFooter">
            Найдено: {{ filteredItems.length }}
          </div>
        </div>
      </Transition>
    </div>

</template>