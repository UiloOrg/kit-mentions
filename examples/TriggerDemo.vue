<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const tags: MentionsOption[] = [
  { value: 'bug', label: '缺陷' },
  { value: 'feature', label: '需求' },
  { value: 'docs', label: '文档' },
  { value: 'blocked', label: '已阻塞', disabled: true },
];
const tagValue = ref('');
const multiValue = ref('');
const lastSearch = ref('');
const lastSelect = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">触发字符与分隔符</h3>
      <span id="tag-label" class="demo-item__label">标签提及</span>
      <UMentions
        id="mentions-tags"
        v-model="tagValue"
        :options="tags"
        trigger="#"
        split=","
        :filterable="false"
        :rows="2"
        :maxlength="120"
        placeholder="输入 # 选择标签"
        aria-labelledby="tag-label"
        aria-describedby="tag-hint"
        @search="lastSearch = $event"
        @select="lastSelect = $event.label"
      />
      <p id="tag-hint" class="demo-item__hint">搜索：{{ lastSearch }} · 选择：{{ lastSelect }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">多触发符</h3>
      <UMentions
        id="mentions-multi"
        v-model="multiValue"
        :options="tags"
        :prefix="['#', '@']"
        split=","
        :rows="2"
        placeholder="输入 # 或 @ 选择标签"
        aria-label="多触发符提及输入"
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

.demo-item__label {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
