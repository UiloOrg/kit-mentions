<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsExpose, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
];

const mentionRef = ref<MentionsExpose | null>(null);
const value = ref('');
const readOnly = ref(false);
const exposedText = ref('');
const mounted = ref(true);

const readExpose = (): void => {
  const instance = mentionRef.value;
  if (!instance) {
    exposedText.value = 'missing';
    return;
  }
  exposedText.value = [
    instance.root ? instance.root.className : 'no-root',
    instance.textarea ? instance.textarea.tagName : 'no-textarea',
    instance.subComponents.popover ? 'popover' : 'no-popover',
  ].join('|');
};
const focusMentions = (): void => mentionRef.value?.focus();
const blurMentions = (): void => mentionRef.value?.blur();
const closeMentions = (): void => mentionRef.value?.close();
const setExternalValue = (): void => {
  value.value = '外部内容';
};
const onDemoKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'F2') {
    event.preventDefault();
    readOnly.value = !readOnly.value;
  }
};
const toggleMounted = (): void => {
  mounted.value = !mounted.value;
};
</script>

<template>
  <div class="mentions-coverage-demo" @keydown="onDemoKeydown">
    <button id="mentions-read" type="button" @click="readExpose">读取实例</button>
    <button id="mentions-focus" type="button" @click="focusMentions">聚焦输入</button>
    <button id="mentions-blur" type="button" @click="blurMentions">失焦输入</button>
    <button id="mentions-close" type="button" @click="closeMentions">关闭面板</button>
    <button id="mentions-external" type="button" @click="setExternalValue">外部改值</button>
    <span id="mentions-exposed">{{ exposedText }}</span>
    <UMentions
      id="mentions-ro"
      ref="mentionRef"
      v-model="value"
      :options="options"
      :read-only="readOnly"
      placeholder="覆盖测试"
      aria-label="覆盖测试"
    />
    <div id="mentions-mount-area">
      <button id="toggle-mentions" type="button" @click="toggleMounted">切换挂载</button>
      <UMentions
        v-if="mounted"
        v-model="value"
        :options="options"
        placeholder="切换挂载"
        aria-label="切换挂载"
      />
    </div>
  </div>
</template>

<style scoped>
.mentions-coverage-demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}
</style>
