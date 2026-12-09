<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
const subComponents = {
  popover: {
    props: { panelClass: 'demo-mentions-panel' },
  },
};
</script>

<template>
  <div class="demo">
    <UMentions
      :options="options"
      :sub-components="subComponents"
      :rows="2"
      placeholder="输入 @ 使用自定义面板"
      aria-label="内部组件"
    />
    <p class="demo-item__hint">通过 subComponents 为内部气泡追加 panelClass。</p>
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
