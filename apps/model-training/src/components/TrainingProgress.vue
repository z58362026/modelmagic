<template>
  <div class="training-progress">
    <h2>Training Progress</h2>
    <div v-if="isLoading">Loading...</div>
    <div v-else>
      <p>Current Epoch: {{ currentEpoch }}</p>
      <p>Loss: {{ loss }}</p>
      <p>Accuracy: {{ accuracy }}%</p>
      <progress :value="progress" max="100"></progress>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';

export default defineComponent({
  name: 'TrainingProgress',
  setup() {
    const isLoading = ref(true);
    const currentEpoch = ref(0);
    const loss = ref(0);
    const accuracy = ref(0);
    const progress = ref(0);

    onMounted(() => {
      // Simulate fetching training progress data
      setTimeout(() => {
        currentEpoch.value = 5;
        loss.value = 0.25;
        accuracy.value = 85;
        progress.value = 50;
        isLoading.value = false;
      }, 2000);
    });

    return {
      isLoading,
      currentEpoch,
      loss,
      accuracy,
      progress,
    };
  },
});
</script>

<style scoped>
.training-progress {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f9f9f9;
}
</style>