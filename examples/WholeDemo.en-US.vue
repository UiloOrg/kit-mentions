<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'bug', label: 'Bug' },
  { value: 'feature', label: 'Feature' },
  { value: 'docs', label: 'Docs' },
];
const value = ref('');
</script>

<template>
  <div class="demo">
    <UMentions
      id="mentions-whole"
      v-model="value"
      :options="options"
      :prefix="['#', '@']"
      split=","
      whole
      :rows="2"
      placeholder="Insert a mention, then press Backspace to delete it as a whole"
      aria-label="Whole deletion"
    />
    <p class="demo-item__hint">
      Place the caret after an inserted mention and press Backspace once to remove the whole token.
    </p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
