<template>
  <div class="training">
    <h1>Model Training</h1>
    <TrainingProgress />
    <!-- Additional training components can be added here -->
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import TrainingProgress from '@/components/TrainingProgress.vue';

export default defineComponent({
  name: 'Training',
  components: {
    TrainingProgress,
  },
});
</script>

<style scoped>
.training {
  padding: 20px;
}
</style>