<script setup lang="ts">
import { computed, ref } from 'vue';
import styles from './SearchInput.module.css';
import type { SearchInputProps } from './types';
import useCatalogStore from '../../stores/catalogStore';
import { storeToRefs } from 'pinia';

const { openModal } = defineProps<SearchInputProps>();

const store = useCatalogStore();
const { searchQuery, filteredItems } = storeToRefs(store);

const isDropdownOpen = ref(false);

const showDropdown = computed(() => 
  isDropdownOpen.value && filteredItems.value.length > 0
);

const handleInput = (event: Event) => {
  searchQuery.value = (event.target as HTMLInputElement).value;
  isDropdownOpen.value = true;
};

const selectItem = (item: string) => {
  searchQuery.value = item;
  isDropdownOpen.value = false;
};

const handleKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    isDropdownOpen.value = false;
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