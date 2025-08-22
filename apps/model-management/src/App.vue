<template>
  <div id="app">
    <h1>Model Management Platform</h1>
    <ModelList />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import ModelList from './components/ModelList.vue';

export default defineComponent({
  name: 'App',
  components: {
    ModelList
  }
});
</script>

<style scoped>
#app {
  text-align: center;
  padding: 20px;
}
</style>