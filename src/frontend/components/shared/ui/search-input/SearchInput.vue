<script setup lang="ts">
import { computed, ref } from 'vue';
import styles from './SearchInput.module.css';
import type { SearchInputProps } from './types';

const { items, openModal } = defineProps<SearchInputProps>();

const searchQuery = ref('');
const isDropdownOpen = ref(false);
const selectedIndex = ref(-1);

const filteredItems = computed(() => {
  if (!searchQuery.value.trim()) {
    return [];
  }
  
  return items.filter(item => 
    item.product.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const showDropdown = computed(() => 
  isDropdownOpen.value && filteredItems.value.length > 0
);

const handleInput = (event: Event) => {
  searchQuery.value = (event.target as HTMLInputElement).value;
  isDropdownOpen.value = true;
  selectedIndex.value = -1;
};


const handleBlur = () => {
  isDropdownOpen.value = false;
  selectedIndex.value = -1;
};

const selectItem = (item: string) => {
  searchQuery.value = item;
  isDropdownOpen.value = false;
  selectedIndex.value = -1;
};

const handleKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    isDropdownOpen.value = false;
    selectedIndex.value = -1;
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
      @blur="handleBlur"
      @keydown="handleKeyDown"
      >
    </div>
    <Transition name="dropdown">
        <div v-if="showDropdown" :class="styles.dropdown">
          <ul :class="styles.dropdownList">
            <li
              v-for="(item, index) in filteredItems"
              :key="item.id"
              :class="[
                styles.dropdownItem,
                { [styles.dropdownItemActive]: index === selectedIndex }
              ]"
              @mousedown.prevent="selectItem(item.product.name)"
              @mouseenter="selectedIndex = index"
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