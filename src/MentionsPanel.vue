<script lang="ts">
import type { MentionsOption } from './UMentions.vue';

/** 提及候选面板属性。 */
export interface MentionsPanelProps {
  /** listbox id，由外层 combobox 的 aria-controls 引用。 */
  id: string;
  /** 候选列表。 */
  options: MentionsOption[];
  /** 当前高亮项索引。 */
  activeIndex: number;
  /** 是否加载中。 */
  loading: boolean;
  /** 空态文案。 */
  emptyText: string;
  /** listbox 可访问名称。 */
  label?: string;
}

/** 提及候选面板事件。 */
export interface MentionsPanelEmits {
  /** 选择某一候选项。 */
  pick: [option: MentionsOption];
}

/** 提及候选面板插槽。 */
export interface MentionsPanelSlots {
  /** 自定义候选项。 */
  option?: (scope: { option: MentionsOption; index: number; active: boolean }) => unknown;
  /** 自定义空态。 */
  empty?: () => unknown;
  /** 自定义加载态。 */
  loading?: () => unknown;
}
</script>

<script setup lang="ts">
withDefaults(defineProps<MentionsPanelProps>(), {
  label: '',
});
const emit = defineEmits<MentionsPanelEmits>();
defineSlots<MentionsPanelSlots>();

const onPick = (option: MentionsOption): void => {
  if (option.disabled) return;
  emit('pick', option);
};
</script>

<template>
  <div :id="id" class="u-mentions__panel" role="listbox" :aria-label="label || undefined">
    <div v-if="loading" class="u-mentions__status" role="status" aria-live="polite">
      <slot name="loading">
        <span class="u-mentions__spinner" aria-hidden="true" />
      </slot>
    </div>
    <div v-else-if="options.length === 0" class="u-mentions__empty" role="status">
      <slot name="empty">{{ emptyText }}</slot>
    </div>
    <button
      v-for="(option, index) in options"
      :id="`${id}-${index}`"
      :key="String(option.value)"
      type="button"
      class="u-mentions__option"
      :class="{ 'is-active': index === activeIndex, 'is-disabled': option.disabled }"
      role="option"
      :aria-selected="index === activeIndex"
      :disabled="option.disabled"
      @mousedown.prevent
      @click="onPick(option)"
    >
      <slot name="option" :option="option" :index="index" :active="index === activeIndex">
        <span class="u-mentions__option-label">{{ option.label }}</span>
      </slot>
    </button>
  </div>
</template>

<style scoped>
.u-mentions__panel {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  max-height: min(var(--uilo-size-320), 50dvh);
  overflow-y: auto;
  overscroll-behavior: contain;
  min-width: 0;
}

.u-mentions__option {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  width: 100%;
  min-height: var(--uilo-size-32);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  text-align: left;
}

.u-mentions__option.is-active {
  background: var(--uilo-color-bg-accent);
}

.u-mentions__option.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-mentions__option-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-mentions__status {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: var(--uilo-size-32);
  padding: var(--uilo-space-2);
}

.u-mentions__spinner {
  width: var(--uilo-icon-size-16);
  height: var(--uilo-icon-size-16);
  border: var(--uilo-border-width-medium) solid var(--uilo-color-border-subtle);
  border-top-color: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  animation: u-mentions-spin var(--uilo-duration-slow) linear infinite;
}

.u-mentions__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: var(--uilo-size-44);
  padding: var(--uilo-space-3);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-13);
  text-align: center;
}

@keyframes u-mentions-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (pointer: coarse), (any-pointer: coarse) {
  .u-mentions__option {
    min-height: var(--uilo-size-44);
    font-size: var(--uilo-font-size-16);
  }
}

:global(html[data-uilo-touch] .u-mentions__option) {
  min-height: var(--uilo-size-44);
  font-size: var(--uilo-font-size-16);
}

@media (prefers-reduced-motion: reduce) {
  .u-mentions__spinner {
    animation: none;
  }
}
</style>
