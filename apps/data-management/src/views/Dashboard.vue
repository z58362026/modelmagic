<template>
  <div class="dashboard">
    <h1>Data Management Dashboard</h1>
    <data-table />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import DataTable from '../components/DataTable.vue';

export default defineComponent({
  name: 'Dashboard',
  components: {
    DataTable
  }
});
</script>

<style scoped>
.dashboard {
  padding: 20px;
}
</style>