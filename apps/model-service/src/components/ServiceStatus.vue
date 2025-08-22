<template>
  <div class="service-status">
    <h2>Service Status</h2>
    <ul>
      <li v-for="service in services" :key="service.name">
        <span>{{ service.name }}:</span>
        <span :class="{'status-online': service.isOnline, 'status-offline': !service.isOnline}">
          {{ service.isOnline ? 'Online' : 'Offline' }}
        </span>
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'ServiceStatus',
  data() {
    return {
      services: [
        { name: 'Model API', isOnline: true },
        { name: 'Training Service', isOnline: false },
        { name: 'Data Service', isOnline: true },
      ],
    };
  },
});
</script>

<style scoped>
.service-status {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.status-online {
  color: green;
}

.status-offline {
  color: red;
}
</style>