<template>
  <div id="app">
    <h1>Model Service Platform</h1>
    <WujieWrapper>
      <Services />
    </WujieWrapper>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import WujieWrapper from '@/shared/components/WujieWrapper.vue';
import Services from './views/Services.vue';

export default defineComponent({
  name: 'App',
  components: {
    WujieWrapper,
    Services
  }
});
</script>

<style scoped>
#app {
  text-align: center;
  padding: 20px;
}
</style>