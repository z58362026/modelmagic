<template>
  <div>
    <h1>Model Services</h1>
    <p>Welcome to the Model Service Platform. Here you can manage and monitor your model services.</p>
    <ServiceStatus />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import ServiceStatus from '../components/ServiceStatus.vue';

export default defineComponent({
  name: 'Services',
  components: {
    ServiceStatus
  }
});
</script>

<style scoped>
h1 {
  color: #42b983;
}
</style>