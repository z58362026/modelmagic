<template>
  <div id="app">
    <h1>Model Training Platform</h1>
    <TrainingProgress />
    <router-view />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import TrainingProgress from './components/TrainingProgress.vue';

export default defineComponent({
  name: 'App',
  components: {
    TrainingProgress
  }
});
</script>

<style scoped>
#app {
  text-align: center;
  padding: 20px;
}
</style>