<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
const value = ref('');
const loadingValue = ref('');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">自定义候选</h3>
      <UMentions
        id="mentions-slots"
        v-model="value"
        :options="options"
        placeholder="输入 @ 查看自定义候选"
        aria-label="候选插槽"
      >
        <template #option="{ option }">
          <span class="demo-option-label">{{ option.label }}</span>
          <span class="demo-option-value">{{ option.value }}</span>
        </template>
      </UMentions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">加载态</h3>
      <UMentions
        id="mentions-slots-loading"
        v-model="loadingValue"
        :options="options"
        loading
        placeholder="输入 @ 查看加载插槽"
        aria-label="加载插槽"
      >
        <template #loading>正在加载候选…</template>
      </UMentions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态</h3>
      <UMentions
        id="mentions-slots-empty"
        v-model="emptyValue"
        :options="[]"
        placeholder="输入 @ 查看空态插槽"
        aria-label="空态插槽"
      >
        <template #empty>没有可提及的成员</template>
      </UMentions>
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
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-option-label {
  flex: 1;
  min-width: 0;
}

.demo-option-value {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
