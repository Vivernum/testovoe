<script setup lang="ts">
import { ref } from 'vue';
let someText = ref<string>('Дальше будет новый текст - ');
const buttonHandler = () => {
  someText.value += ' текст';
  // @ts-ignore
  window.electronAPI.getCatalog().then((data) => console.log(data));
};
</script>

<template>

  <h1>{{ someText }}</h1>
  <button type="button" @click="buttonHandler">Поменять состояние</button>

</template>
