<template>
  <div>
    <h1>Model List</h1>
    <ul>
      <li v-for="model in models" :key="model.id">
        {{ model.name }}
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'ModelList',
  data() {
    return {
      models: [
        { id: 1, name: 'Model A' },
        { id: 2, name: 'Model B' },
        { id: 3, name: 'Model C' },
      ],
    };
  },
});
</script>

<style scoped>
h1 {
  color: #333;
}
</style>