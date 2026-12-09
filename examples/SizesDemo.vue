<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
</script>

<template>
  <div class="demo">
    <UMentions
      :options="options"
      size="sm"
      :rows="2"
      placeholder="小尺寸，输入 @ 提及"
      aria-label="小尺寸"
    />
    <UMentions
      :options="options"
      size="md"
      :rows="2"
      placeholder="中尺寸，输入 @ 提及"
      aria-label="中尺寸"
    />
    <UMentions
      :options="options"
      size="lg"
      :rows="2"
      placeholder="大尺寸，输入 @ 提及"
      aria-label="大尺寸"
    />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: calc(460 * var(--uilo-unit));
}
</style>
