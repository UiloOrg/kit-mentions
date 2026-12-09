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
    <section class="demo-item">
      <h3 class="demo-item__title">下方（默认）</h3>
      <UMentions
        :options="options"
        placement="bottom"
        :rows="2"
        placeholder="输入 @ 向下展开"
        aria-label="下方面板"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">上方</h3>
      <UMentions
        :options="options"
        placement="top"
        :rows="2"
        placeholder="输入 @ 向上展开"
        aria-label="上方面板"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
