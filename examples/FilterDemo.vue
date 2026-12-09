<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
  { value: 'liu', label: '刘洋' },
];
const customValue = ref('');
const validateValue = ref('');
const lastSearch = ref('');

const filterByValue = (query: string, option: MentionsOption): boolean =>
  String(option.value).startsWith(query.toLowerCase());
const validateSearch = (text: string): boolean => !text.includes(' ');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">自定义过滤</h3>
      <UMentions
        id="mentions-custom-filter"
        v-model="customValue"
        :options="options"
        :filter-option="filterByValue"
        placeholder="输入 @l 按 value 前缀匹配"
        aria-label="自定义过滤"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">校验查询</h3>
      <p class="demo-item__hint">查询包含空格时关闭候选面板。</p>
      <UMentions
        id="mentions-validate"
        v-model="validateValue"
        :options="options"
        :validate-search="validateSearch"
        placeholder="输入 @林 空格 试试"
        aria-label="校验查询"
        @search="lastSearch = $event"
      />
      <p class="demo-item__hint">当前查询：{{ lastSearch || '—' }}</p>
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

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
