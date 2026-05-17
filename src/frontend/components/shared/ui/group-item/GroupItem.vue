<script setup lang="ts">
import styles from './GroupItem.module.css';
import type { GroupItemProps } from './types';

const { item, callback } = defineProps<GroupItemProps>();
</script>

<template>

  <article :class="styles.itemCard" @click="callback ? callback(item.id) : () => {}">
    <img :class="styles.itemImage" src="../../../../assets/5_Dots.svg" alt="Изображение группы" />
    <span :class="styles.groupName">{{ item.name }}</span>
  </article>

</template>