<template>
  <div id="data-management">
    <h1>Data Management Platform</h1>
    <Dashboard />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Dashboard from './views/Dashboard.vue';

export default defineComponent({
  name: 'App',
  components: {
    Dashboard
  }
});
</script>

<style scoped>
#data-management {
  padding: 20px;
}
</style>