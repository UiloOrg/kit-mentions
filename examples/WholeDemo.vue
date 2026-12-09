<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'bug', label: '缺陷' },
  { value: 'feature', label: '需求' },
  { value: 'docs', label: '文档' },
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
      placeholder="插入提及后按 Backspace 整块删除"
      aria-label="整块删除"
    />
    <p class="demo-item__hint">将光标放到已插入的提及后，按一次 Backspace 删除整个提及。</p>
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
