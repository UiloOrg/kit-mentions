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
      <h3 class="demo-item__title">自动</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="auto"
        placeholder="输入 @ 按输入能力切换"
        aria-label="自动面板"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">气泡</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="popover"
        placeholder="输入 @ 始终使用气泡"
        aria-label="气泡面板"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">内联列表</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="inline"
        placeholder="输入 @ 始终在输入框下方展示"
        aria-label="内联列表面板"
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
