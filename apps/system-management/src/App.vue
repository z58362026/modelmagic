<template>
  <div id="app">
    <h1>System Management Platform</h1>
    <WujieWrapper>
      <Settings />
    </WujieWrapper>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import WujieWrapper from '@/shared/components/WujieWrapper.vue';
import Settings from './views/Settings.vue';

export default defineComponent({
  name: 'App',
  components: {
    WujieWrapper,
    Settings
  }
});
</script>

<style scoped>
#app {
  text-align: center;
}
</style>