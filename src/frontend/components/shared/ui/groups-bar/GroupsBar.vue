<script setup lang="ts">
import { ref } from 'vue';
import GroupItem from '../group-item/GroupItem.vue';
import styles from './GroupsBar.module.css';
import useCatalogStore from '../../stores/catalogStore';
import { storeToRefs } from 'pinia';

const store = useCatalogStore();
const { catalogs } = storeToRefs(store);
const { filterChangeHandler } = store;

const theme = ref<string>('light');

const toggleTheme = () => {
  const oldValue = theme.value;
  theme.value = theme.value === 'light' ? 'dark' : 'light';

  document.documentElement.classList.remove(oldValue);
  document.documentElement.classList.add(theme.value);
};

</script>

<template>

  <nav :class="styles.navigation">
    <button :class="styles.toggleButton" :type="'button'" @click="toggleTheme" >Тема: {{ theme === 'light' ? 'Светлая' : 'Темная'}}</button>
    <ul :class="styles.groupList">
      <li
        :class="styles.groupListItem"
        v-for="catalog in catalogs"
        :key="catalog.id"
        @click="filterChangeHandler(catalog.id)"
      >
        <GroupItem :item="catalog" />
      </li>
    </ul>
    <button :class="styles.resetButton" :type="'button'" @click="(filterChangeHandler(null))">Сбросить фильтры</button>
  </nav>

</template>