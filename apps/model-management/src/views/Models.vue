<template>
  <div>
    <h1>Model Management</h1>
    <ModelList />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import ModelList from '@/components/ModelList.vue';

export default defineComponent({
  name: 'Models',
  components: {
    ModelList
  }
});
</script>

<style scoped>
/* Add any specific styles for the Models view here */
</style>