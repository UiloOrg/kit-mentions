<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
];
const disabledValue = ref('@林晓 ');
const readonlyValue = ref('@陈默 ');
const invalidValue = ref('');
const loadingValue = ref('');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">禁用与只读</h3>
      <UMentions
        id="mentions-disabled"
        v-model="disabledValue"
        :options="options"
        disabled
        aria-label="禁用的提及输入"
      />
      <UMentions
        id="mentions-readonly"
        v-model="readonlyValue"
        :options="options"
        read-only
        aria-label="只读的提及输入"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">错误与必填</h3>
      <UMentions
        id="mentions-invalid"
        v-model="invalidValue"
        :options="options"
        invalid
        required
        placeholder="输入 @ 查看错误态"
        aria-label="错误态提及输入"
        aria-describedby="mentions-invalid-help"
      />
      <p id="mentions-invalid-help" class="demo-item__hint">该字段必填，且当前内容无效。</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">加载中</h3>
      <UMentions
        id="mentions-loading"
        v-model="loadingValue"
        :options="options"
        loading
        placeholder="输入 @ 查看加载状态"
        aria-label="加载中的提及输入"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态</h3>
      <UMentions
        id="mentions-empty"
        v-model="emptyValue"
        :options="[]"
        empty-text="暂无候选"
        placeholder="输入 @ 查看空态"
        aria-label="空候选提及输入"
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
