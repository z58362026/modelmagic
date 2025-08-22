<template>
  <div class="system-settings">
    <h1>System Settings</h1>
    <form @submit.prevent="saveSettings">
      <div>
        <label for="setting1">Setting 1:</label>
        <input type="text" id="setting1" v-model="settings.setting1" />
      </div>
      <div>
        <label for="setting2">Setting 2:</label>
        <input type="text" id="setting2" v-model="settings.setting2" />
      </div>
      <button type="submit">Save Settings</button>
    </form>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'SystemSettings',
  setup() {
    const settings = ref({
      setting1: '',
      setting2: ''
    });

    const saveSettings = () => {
      // Logic to save settings
      console.log('Settings saved:', settings.value);
    };

    return {
      settings,
      saveSettings
    };
  }
});
</script>

<style scoped>
.system-settings {
  padding: 20px;
}
</style>