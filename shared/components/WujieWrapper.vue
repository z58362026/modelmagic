<template>
  <div>
    <wujie-app
      :name="appName"
      :url="appUrl"
      :props="appProps"
      @load="onLoad"
      @error="onError"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'WujieWrapper',
  props: {
    appName: {
      type: String,
      required: true
    },
    appUrl: {
      type: String,
      required: true
    },
    appProps: {
      type: Object,
      default: () => ({})
    }
  },
  methods: {
    onLoad() {
      console.log(`${this.appName} loaded successfully.`);
    },
    onError(err: Error) {
      console.error(`Error loading ${this.appName}:`, err);
    }
  }
});
</script>

<style scoped>
/* Add any specific styles for the WujieWrapper component here */
</style>