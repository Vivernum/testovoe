<script>
import styles from './GroupItem.module.css';

export default {
  setup() {
    return {
      styles,
    }
  },

  props: {
    item: {
      id: Number,
      idParent: Number | null,
      name: String,
      logo: String | null,
    },
    callback: {
      type: Function,
      required: false,
    }
  }
}
</script>

<template>

  <article :class="styles.itemCard" @click="callback ? callback(item.id) : () => {}">
    <img :class="styles.itemImage" src="../../../../assets/5_Dots.svg" alt="Изображение группы" />
    <span :class="styles.groupName">{{ item.name }}</span>
  </article>

</template>