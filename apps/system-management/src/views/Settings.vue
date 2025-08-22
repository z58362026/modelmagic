<template>
  <div class="settings">
    <h1>System Settings</h1>
    <form>
      <div class="form-group">
        <label for="setting1">Setting 1</label>
        <input type="text" id="setting1" v-model="setting1" />
      </div>
      <div class="form-group">
        <label for="setting2">Setting 2</label>
        <input type="text" id="setting2" v-model="setting2" />
      </div>
      <button type="submit" @click.prevent="saveSettings">Save Settings</button>
    </form>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'Settings',
  setup() {
    const setting1 = ref('');
    const setting2 = ref('');

    const saveSettings = () => {
      // Logic to save settings
      console.log('Settings saved:', { setting1: setting1.value, setting2: setting2.value });
    };

    return {
      setting1,
      setting2,
      saveSettings,
    };
  },
});
</script>

<style scoped>
.settings {
  padding: 20px;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
}

input {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
}

button {
  padding: 10px 15px;
}
</style>