<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
const value = ref('');
const log = ref<string[]>([]);

const record = (name: string, detail: string): void => {
  log.value = [`${name}: ${detail}`, ...log.value].slice(0, 5);
};
</script>

<template>
  <div class="demo">
    <UMentions
      id="mentions-events"
      v-model="value"
      :options="options"
      placeholder="输入 @ 触发事件"
      aria-label="事件示例"
      @update:model-value="record('update', $event)"
      @search="record('search', $event)"
      @select="record('select', $event.label)"
      @focus="record('focus', '')"
      @blur="record('blur', '')"
    />
    <p class="demo-value">当前值：{{ value || '—' }}</p>
    <ul class="demo-log">
      <li v-for="item in log" :key="item">{{ item }}</li>
    </ul>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo-log {
  display: grid;
  gap: var(--uilo-space-1);
  margin: 0;
  padding-left: var(--uilo-space-4);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
