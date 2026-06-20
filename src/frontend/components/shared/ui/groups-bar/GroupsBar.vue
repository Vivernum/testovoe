<script>
import GroupItem from '../group-item/GroupItem.vue';
import styles from './GroupsBar.module.css';
import useCatalogStore from '../../stores/catalogStore';
import { mapState, mapActions } from 'pinia';

export default {
  components: {
    GroupItem,
  },

  setup() {
    return {
      styles,
    }
  },

  data() {
    return {
      theme: 'light',
    }
  },

  computed: {
    ...mapState(useCatalogStore, ['catalogs']),
  },

  methods: {
    ...mapActions(useCatalogStore, ['filterChangeHandler']),
    toggleTheme() {
      const oldValue = this.theme;
      this.theme = this.theme === 'light' ? 'dark' : 'light';
      document.documentElement.classList.remove(oldValue);
      document.documentElement.classList.add(this.theme);
    }
  }
}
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