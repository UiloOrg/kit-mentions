<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];

const value = ref('');
const picked = ref('');
</script>

<template>
  <div class="demo">
    <UMentions
      id="mentions-basic"
      v-model="value"
      :options="options"
      aria-label="Mention a member"
      placeholder="Type @ to mention a member"
      @select="picked = $event.label"
    />
    <p id="mentions-selected" class="demo__selected">{{ picked }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo__selected {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
