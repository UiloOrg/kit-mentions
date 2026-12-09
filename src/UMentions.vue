<script lang="ts">
/**
 * 提及候选项。
 * @en Mention option.
 */
export interface MentionsOption {
  /**
   * 选项值。
   * @en Option value.
   */
  value: string | number;
  /**
   * 显示文本，也是插入到输入框的文本。
   * @en Display text, also inserted into the input.
   */
  label: string;
  /**
   * 是否禁用。
   * @en Whether disabled.
   */
  disabled?: boolean;
}

/**
 * 内部气泡配置。
 * @en Internal popover configuration.
 */
export interface MentionsPopoverPart {
  /**
   * 气泡 props。
   * @en Popover props.
   */
  props?: Partial<PopoverProps>;
  /**
   * 气泡事件。
   * @en Popover events.
   */
  events?: EventHandlers<PopoverEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /**
   * 候选面板。
   * @en Candidate panel.
   */
  popover?: MentionsPopoverPart;
}

/** 提及输入属性。 */
export interface Props {
  /**
   * 双向绑定值。
   * @default ''
   */
  modelValue?: string;
  /**
   * 候选列表。
   * @default []
   */
  options: MentionsOption[];
  /**
   * 触发字符。
   * @default '@'
   */
  trigger?: string;
  /**
   * 触发字符集合，优先于 `trigger`。
   * @default undefined
   */
  prefix?: string | string[];
  /**
   * 插入后追加的分隔符，也用于终止当前提及词。
   * @default ' '
   */
  split?: string;
  /**
   * Backspace 是否整块删除一个提及。
   * @default false
   */
  whole?: boolean;
  /**
   * 是否按输入内容筛选候选。
   * @default true
   */
  filterable?: boolean;
  /**
   * 自定义候选过滤；不设置时按 label 包含匹配。
   * @en Custom candidate filtering; defaults to label containment.
   * @default undefined
   * @defaultEn undefined
   */
  filterOption?: (query: string, option: MentionsOption) => boolean;
  /**
   * 校验当前查询是否展示候选；返回 false 关闭面板。
   * @en Validate whether the current query shows candidates; return false to close the panel.
   * @default undefined
   * @defaultEn undefined
   */
  validateSearch?: (query: string, split: string) => boolean;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否只读。
   * @default false
   */
  readOnly?: boolean;
  /**
   * 错误态。
   * @en Invalid state.
   * @default false
   * @defaultEn false
   */
  invalid?: boolean;
  /**
   * 是否必填（ARIA）。
   * @en Whether required (ARIA).
   * @default false
   * @defaultEn false
   */
  required?: boolean;
  /**
   * 输入尺寸。
   * @en Input size.
   * @default 'md'
   * @defaultEn 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 初始行数。
   * @default 3
   */
  rows?: number;
  /**
   * 最大字符数。
   * @en Maximum character count.
   */
  maxlength?: number;
  /** 占位文本。 */
  placeholder?: string;
  /**
   * 候选是否加载中。
   * @default false
   */
  loading?: boolean;
  /**
   * 无候选时的空态文案；为空时使用全局语言包。
   * @default ''
   */
  emptyText?: string;
  /**
   * 无可见标签时的可访问名称。
   * @en Accessible name when no visible label is available.
   */
  ariaLabel?: string;
  /**
   * 关联可见标签的 id。
   * @en Id of the visible label.
   */
  ariaLabelledby?: string;
  /**
   * 关联提示或错误文本的 id。
   * @en Id of the hint or error text.
   */
  ariaDescribedby?: string;
  /**
   * 移动面板模式：`auto` 按输入能力切换（触屏内联、桌面气泡）、`popover` 锚定气泡、`inline` 输入框下方内联列表。
   * 兼容值 `sheet` 已废弃，映射为 `inline`。
   * @default 'auto'
   * @en Mobile panel mode: `auto` follows the input capability (inline on touch, popover on desktop), `popover` for an anchored popover, `inline` for a list below the field.
   * @defaultEn 'auto'
   * @deprecated `sheet` 已废弃，请使用 `inline`。
   */
  mobileMode?: 'auto' | 'popover' | 'inline' | 'sheet';
  /**
   * 候选面板出现位置。
   * @en Candidate panel placement.
   * @default 'bottom'
   * @defaultEn 'bottom'
   */
  placement?: PopoverProps['placement'];
  /**
   * 内部组件配置。
   * @en Internal component configuration.
   */
  subComponents?: SubComponents;
}

/** 提及输入事件。 */
export interface Emits {
  /** 内容变化。 */
  'update:modelValue': [value: string];
  /** 触发字符后的关键词变化。 */
  search: [query: string];
  /** 选择候选项。 */
  select: [option: MentionsOption];
  /**
   * 输入框获得焦点。
   * @en Input focused.
   */
  focus: [];
  /**
   * 输入框失去焦点。
   * @en Input blurred.
   */
  blur: [];
}

/**
 * 提及候选插槽。
 * @en Mention candidate slots.
 */
export interface Slots {
  /**
   * 自定义候选项。
   * @en Custom candidate item.
   */
  option?: (scope: { option: MentionsOption; index: number; active: boolean }) => unknown;
  /**
   * 自定义空态。
   * @en Custom empty state.
   */
  empty?: () => unknown;
  /**
   * 自定义加载态。
   * @en Custom loading state.
   */
  loading?: () => unknown;
}

const EVENT_UPDATE = 'update:modelValue' as const;

/** 提及输入暴露。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
  /** 原生 textarea。 */
  textarea: HTMLTextAreaElement | null;
  /** 内部组件实例。 */
  subComponents: {
    popover: PopoverExpose | null;
  };
  /** 聚焦输入。 */
  focus: () => void;
  /** 失焦输入。 */
  blur: () => void;
  /** 关闭候选面板。 */
  close: () => void;
}
</script>

<script setup lang="ts">
import {
  useComponentDefaults,
  useComponentProps,
  useInputMode,
  useUiloLocale,
} from '@uilo/kit-config';
import { UPopover } from '@uilo/kit-popover';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { useId } from '@uilo/kit-use-id';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import MentionsPanel from './MentionsPanel.vue';

import type { PopoverEmits, PopoverExpose, PopoverProps } from '@uilo/kit-popover';
import type { EventHandlers } from '@uilo/kit-sub-components';

interface TokenContext {
  start: number;
  end: number;
  query: string;
}

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: '',
  options: () => [],
  trigger: '@',
  prefix: undefined,
  split: ' ',
  whole: false,
  filterable: true,
  filterOption: undefined,
  validateSearch: undefined,
  disabled: false,
  readOnly: false,
  invalid: false,
  required: false,
  size: 'md',
  rows: 3,
  maxlength: undefined,
  placeholder: '',
  loading: false,
  emptyText: '',
  ariaLabel: '',
  ariaLabelledby: '',
  ariaDescribedby: '',
  mobileMode: undefined,
  placement: 'bottom',
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
defineSlots<Slots>();
const props = useComponentProps('UMentions', rawProps);
const { locale } = useUiloLocale();

const rootEl = ref<HTMLElement | null>(null);
const textareaEl = ref<HTMLTextAreaElement | null>(null);
const mirrorEl = ref<HTMLDivElement | null>(null);
const popoverRef = ref<PopoverExpose | null>(null);
const listId = useId('u-mentions-list');
const inputMode = useInputMode();
const pickerDefaults = useComponentDefaults('UPicker');

const resolvedMobileMode = computed(
  () => props.mobileMode ?? pickerDefaults.value?.props?.mobileMode ?? 'auto',
);
const isInline = computed(() => {
  if (resolvedMobileMode.value === 'inline' || resolvedMobileMode.value === 'sheet') return true;
  if (resolvedMobileMode.value === 'popover') return false;
  return inputMode.value.coarsePointer;
});

const triggers = computed<string[]>(() => {
  const raw = props.prefix ?? props.trigger;
  const list = (Array.isArray(raw) ? raw : [raw]).filter(Boolean);
  return [...new Set(list)].sort((a, b) => b.length - a.length);
});
const resolvedEmptyText = computed(() => props.emptyText || locale.value.common.empty);

const open = ref(false);
const activeIndex = ref(0);
const tokenStart = ref(-1);
const tokenEnd = ref(-1);
const query = ref('');
const caretStyle = ref<Record<string, string> | undefined>(undefined);
let lastQuery = '';
let measureFrame = 0;

const draftValue = ref(props.modelValue ?? '');
watch(
  () => props.modelValue,
  (value) => {
    if (value !== draftValue.value) draftValue.value = value ?? '';
  },
);

const visibleOptions = computed<MentionsOption[]>(() => {
  if (!props.filterable || !query.value) return props.options;
  const filter = props.filterOption;
  if (filter) return props.options.filter((option) => filter(query.value, option));
  const keyword = query.value.toLowerCase();
  return props.options.filter((option) => option.label.toLowerCase().includes(keyword));
});
const enabledIndexes = computed(() =>
  visibleOptions.value
    .map((option, index) => (option.disabled ? -1 : index))
    .filter((index) => index >= 0),
);
const panelOpen = computed(
  () => open.value && tokenStart.value >= 0 && !props.disabled && !props.readOnly,
);
const activeOption = computed<MentionsOption | undefined>(
  () => visibleOptions.value[activeIndex.value],
);
const activeId = computed(() =>
  panelOpen.value && visibleOptions.value[activeIndex.value]
    ? `${listId}-${activeIndex.value}`
    : undefined,
);

const boundaryBefore = (text: string): boolean => {
  const previous = text.at(-1);
  if (!previous) return true;
  if (props.split && text.endsWith(props.split)) return true;
  return previous === '\n' || /\s/.test(previous);
};

const findTrigger = (text: string): { index: number; trigger: string } | null => {
  let best: { index: number; trigger: string } | null = null;
  for (const trigger of triggers.value) {
    const index = text.lastIndexOf(trigger);
    if (index < 0) continue;
    if (!boundaryBefore(text.slice(0, index))) continue;
    if (
      !best ||
      index > best.index ||
      (index === best.index && trigger.length > best.trigger.length)
    ) {
      best = { index, trigger };
    }
  }
  return best;
};

const findContext = (): TokenContext | null => {
  const element = textareaEl.value;
  if (!element) return null;
  const caret = Math.min(
    element.selectionStart ?? draftValue.value.length,
    draftValue.value.length,
  );
  const before = draftValue.value.slice(0, caret);
  const found = findTrigger(before);
  if (!found) return null;
  const text = before.slice(found.index + found.trigger.length);
  if (props.split && text.includes(props.split)) return null;
  if (text.includes('\n')) return null;
  if (props.validateSearch && !props.validateSearch(text, props.split)) return null;
  return { start: found.index, end: caret, query: text };
};

const close = (): void => {
  open.value = false;
  activeIndex.value = 0;
  tokenStart.value = -1;
  tokenEnd.value = -1;
  query.value = '';
  lastQuery = '';
  caretStyle.value = undefined;
};

const MIRROR_STYLES = [
  'fontFamily',
  'fontSize',
  'fontWeight',
  'fontStyle',
  'letterSpacing',
  'lineHeight',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'borderTopWidth',
  'borderRightWidth',
  'borderBottomWidth',
  'borderLeftWidth',
  'boxSizing',
  'textTransform',
] as const;

const copyTextareaStyles = (source: HTMLTextAreaElement, target: HTMLElement): void => {
  const styles = window.getComputedStyle(source);
  for (const name of MIRROR_STYLES) target.style[name] = styles[name];
  target.style.whiteSpace = 'pre-wrap';
  target.style.overflowWrap = 'anywhere';
  target.style.wordBreak = 'break-word';
};

const caretPoint = (
  element: HTMLTextAreaElement,
  mirror: HTMLElement,
): { left: number; top: number; lineHeight: number } | null => {
  const rect = element.getBoundingClientRect();
  const styles = window.getComputedStyle(element);
  mirror.style.width = `${rect.width}px`;
  copyTextareaStyles(element, mirror);
  mirror.textContent = draftValue.value.slice(0, element.selectionStart ?? draftValue.value.length);
  const marker = document.createElement('span');
  marker.textContent = '\u200b';
  mirror.append(marker);
  const left = rect.left + marker.offsetLeft - element.scrollLeft;
  const top = rect.top + marker.offsetTop - element.scrollTop;
  const lineHeight =
    Number.parseFloat(styles.lineHeight) || Number.parseFloat(styles.fontSize) * 1.4;
  mirror.textContent = '';
  return { left, top, lineHeight };
};

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

const measureCaret = (): void => {
  if (typeof window === 'undefined') return;
  const element = textareaEl.value;
  const mirror = mirrorEl.value;
  if (!element || !mirror || isInline.value) {
    caretStyle.value = undefined;
    return;
  }
  const point = caretPoint(element, mirror);
  if (!point) return;
  const width = Math.min(320, window.innerWidth - 16);
  const overlap = point.top + point.lineHeight + 160 > window.innerHeight;
  const top = overlap ? Math.max(8, point.top - 200) : point.top + point.lineHeight + 4;
  caretStyle.value = {
    top: `${Math.round(top)}px`,
    left: `${Math.round(clamp(point.left, 8, window.innerWidth - width - 8))}px`,
    right: 'auto',
    bottom: 'auto',
    width: `${width}px`,
    maxWidth: `${width}px`,
    transform: 'none',
  };
};

const scheduleMeasure = (): void => {
  if (typeof window === 'undefined') return;
  if (measureFrame) window.cancelAnimationFrame(measureFrame);
  measureFrame = window.requestAnimationFrame(() => {
    measureFrame = 0;
    measureCaret();
  });
};

const syncContext = (emitSearch: boolean): void => {
  const context = findContext();
  if (!context) {
    close();
    return;
  }
  const sameToken = context.start === tokenStart.value && context.query === query.value;
  tokenStart.value = context.start;
  tokenEnd.value = context.end;
  query.value = context.query;
  open.value = true;
  if (!sameToken) activeIndex.value = enabledIndexes.value[0] ?? 0;
  if (emitSearch && context.query !== lastQuery) {
    lastQuery = context.query;
    emit('search', context.query);
  }
  scheduleMeasure();
};

const move = (delta: number): void => {
  const total = enabledIndexes.value.length;
  if (!total) return;
  const current = enabledIndexes.value.indexOf(activeIndex.value);
  const base = current === -1 ? (delta > 0 ? -1 : 0) : current;
  const next = enabledIndexes.value[(base + delta + total) % total];
  if (next !== undefined) activeIndex.value = next;
};

const pick = (option: MentionsOption | undefined): void => {
  if (!option || option.disabled || tokenStart.value < 0) return;
  const element = textareaEl.value;
  if (!element) return;
  const before = draftValue.value.slice(0, tokenStart.value);
  const after = draftValue.value.slice(tokenEnd.value);
  const inserted = `${option.label}${props.split}`;
  const next = `${before}${inserted}${after}`;
  draftValue.value = next;
  emit(EVENT_UPDATE, next);
  emit('select', option);
  close();
  void nextTick(() => {
    element?.focus();
    const caret = before.length + inserted.length;
    element?.setSelectionRange(caret, caret);
  });
};

const segmentStart = (text: string, end: number): number => {
  const limit = text.slice(0, end);
  const separators = [props.split, ' ', '\n', '\t'].filter(Boolean);
  const positions = separators
    .map((separator) => limit.lastIndexOf(separator))
    .filter((index) => index >= 0)
    .map((index) => {
      const separator = separators.find((item) => limit.startsWith(item, index));
      return index + (separator?.length ?? 1);
    });
  return positions.length ? Math.max(...positions) : 0;
};

const deleteWholeMention = (): boolean => {
  const element = textareaEl.value;
  if (!element) return false;
  const caret = element.selectionStart ?? 0;
  if (caret !== (element.selectionEnd ?? caret)) return false;
  const value = draftValue.value;
  const before = value.slice(0, caret);
  const delimiter = props.split || ' ';
  const candidateEnd = before.endsWith(delimiter) ? caret - delimiter.length : caret;
  const start = segmentStart(before, candidateEnd);
  const candidate = before.slice(start, candidateEnd).trim();
  if (!candidate || !props.options.some((option) => option.label === candidate)) return false;
  const next = `${value.slice(0, start)}${value.slice(caret)}`;
  draftValue.value = next;
  emit(EVENT_UPDATE, next);
  void nextTick(() => {
    element.focus();
    element.setSelectionRange(start, start);
  });
  return true;
};

const handleBackspace = (event: KeyboardEvent): boolean => {
  if (event.key !== 'Backspace' || !props.whole || panelOpen.value) return false;
  if (!deleteWholeMention()) return false;
  event.preventDefault();
  return true;
};

const handleArrow = (event: KeyboardEvent): boolean => {
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return false;
  event.preventDefault();
  if (!panelOpen.value) {
    syncContext(false);
    return true;
  }
  move(event.key === 'ArrowDown' ? 1 : -1);
  return true;
};

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape' && open.value) {
    event.preventDefault();
    close();
    return;
  }
  if (handleBackspace(event)) return;
  if (handleArrow(event)) return;
  if ((event.key === 'Enter' || event.key === 'Tab') && panelOpen.value) {
    event.preventDefault();
    pick(activeOption.value);
  }
};

const onInput = (): void => {
  if (textareaEl.value) draftValue.value = textareaEl.value.value;
  syncContext(true);
};

const onCaretMove = (event: KeyboardEvent): void => {
  if (!open.value) return;
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  syncContext(false);
  scheduleMeasure();
};

const onClick = (): void => {
  if (open.value) syncContext(false);
  scheduleMeasure();
};

const focus = (): void => textareaEl.value?.focus();
const blur = (): void => textareaEl.value?.blur();
const onFocus = (): void => emit('focus');
const onBlur = (): void => {
  emit('blur');
  if (isInline.value) close();
};

onMounted(() => {
  if (typeof window === 'undefined') return;
  window.addEventListener('resize', scheduleMeasure);
  window.addEventListener('scroll', scheduleMeasure, true);
});

onBeforeUnmount(() => {
  if (typeof window === 'undefined') return;
  window.removeEventListener('resize', scheduleMeasure);
  window.removeEventListener('scroll', scheduleMeasure, true);
  if (measureFrame) window.cancelAnimationFrame(measureFrame);
});

defineExpose({
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get textarea(): HTMLTextAreaElement | null {
    return textareaEl.value;
  },
  get subComponents() {
    return { popover: popoverRef.value };
  },
  focus,
  blur,
  close,
});

const popoverProps = computed<Partial<PopoverProps>>(() =>
  mergeSubProps(props.subComponents?.popover?.props ?? {}, {
    open: !isInline.value && panelOpen.value,
    placement: props.placement,
    trigger: 'click',
    label: props.ariaLabel || undefined,
    panelStyle: caretStyle.value,
  }),
);
const popoverEvents = computed(() =>
  mergeSubEvents(props.subComponents?.popover?.events, {
    'update:open': (value: boolean) => {
      if (isInline.value) return;
      if (value) {
        if (tokenStart.value >= 0) {
          open.value = true;
          scheduleMeasure();
        }
        return;
      }
      close();
    },
  }),
);
</script>

<template>
  <div
    ref="rootEl"
    class="u-mentions"
    :class="[
      `u-mentions--${size}`,
      {
        'is-disabled': disabled,
        'is-readonly': readOnly,
        'is-invalid': invalid,
        'is-open': panelOpen,
        'is-inline': isInline,
      },
    ]"
  >
    <UPopover ref="popoverRef" v-bind="popoverProps" v-on="popoverEvents">
      <div class="u-mentions__control-wrap">
        <textarea
          ref="textareaEl"
          :value="draftValue"
          class="u-mentions__control"
          :rows="rows"
          :maxlength="maxlength"
          :placeholder="placeholder"
          :disabled="disabled || undefined"
          :readonly="readOnly || undefined"
          role="combobox"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          :aria-expanded="panelOpen"
          :aria-controls="listId"
          :aria-activedescendant="activeId"
          :aria-label="ariaLabel || undefined"
          :aria-labelledby="ariaLabelledby || undefined"
          :aria-describedby="ariaDescribedby || undefined"
          :aria-busy="loading ? 'true' : undefined"
          :aria-invalid="invalid ? 'true' : undefined"
          :aria-required="required ? 'true' : undefined"
          @input="onInput"
          @keydown="onKeydown"
          @keyup="onCaretMove"
          @click="onClick"
          @focus="onFocus"
          @blur="onBlur"
          @scroll="scheduleMeasure"
        />
        <div ref="mirrorEl" class="u-mentions__mirror" aria-hidden="true" />
      </div>

      <template v-if="!isInline" #content>
        <MentionsPanel
          :id="listId"
          :options="visibleOptions"
          :active-index="activeIndex"
          :loading="loading"
          :empty-text="resolvedEmptyText"
          :label="ariaLabel || undefined"
          @pick="pick"
        >
          <template v-if="$slots.option" #option="scope">
            <slot name="option" v-bind="scope" />
          </template>
          <template v-if="$slots.empty" #empty><slot name="empty" /></template>
          <template v-if="$slots.loading" #loading><slot name="loading" /></template>
        </MentionsPanel>
      </template>
    </UPopover>

    <div v-if="isInline && panelOpen" class="u-mentions__inline">
      <MentionsPanel
        :id="listId"
        :options="visibleOptions"
        :active-index="activeIndex"
        :loading="loading"
        :empty-text="resolvedEmptyText"
        :label="ariaLabel || undefined"
        @pick="pick"
      >
        <template v-if="$slots.option" #option="scope">
          <slot name="option" v-bind="scope" />
        </template>
        <template v-if="$slots.empty" #empty><slot name="empty" /></template>
        <template v-if="$slots.loading" #loading><slot name="loading" /></template>
      </MentionsPanel>
    </div>
  </div>
</template>

<style scoped>
.u-mentions {
  position: relative;
  display: block;
  width: 100%;
  min-width: 0;
}

.u-mentions__control-wrap {
  display: block;
  width: 100%;
  min-width: 0;
}

.u-mentions :deep(.u-popover__trigger) {
  display: flex;
  width: 100%;
}

.u-mentions__inline {
  box-sizing: border-box;
  width: 100%;
  margin-top: var(--uilo-space-1);
  overflow: hidden;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.u-mentions__inline :deep(.u-mentions__panel) {
  padding: var(--uilo-space-1) var(--uilo-space-2);
}

.u-mentions__mirror {
  position: absolute;
  top: 0;
  left: 0;
  overflow: hidden;
  visibility: hidden;
  pointer-events: none;
  z-index: -1;
}

.u-mentions__control {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-height: calc(var(--uilo-control-height-md) * 2);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-input-md);
  line-height: var(--uilo-line-height-body);
  resize: vertical;
  transition:
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    background-color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-mentions--sm .u-mentions__control {
  min-height: calc(var(--uilo-control-height-sm) * 2);
  padding: var(--uilo-space-2);
  font-size: var(--uilo-font-size-input-sm);
}

.u-mentions--lg .u-mentions__control {
  min-height: calc(var(--uilo-control-height-lg) * 2);
  padding: var(--uilo-space-3) var(--uilo-space-4);
  font-size: var(--uilo-font-size-input-lg);
}

@media (hover: hover) and (pointer: fine) {
  .u-mentions__control:hover:not(:disabled) {
    border-color: var(--uilo-color-border-strong);
  }
}

.u-mentions__control:focus-visible {
  border-color: var(--uilo-color-border-strong);
}

.u-mentions.is-invalid .u-mentions__control {
  border-color: var(--uilo-color-state-danger);
}

.u-mentions.is-disabled .u-mentions__control {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
}

.u-mentions.is-readonly .u-mentions__control {
  background: var(--uilo-color-bg-subtle);
}

@media (pointer: coarse), (any-pointer: coarse) {
  .u-mentions__control {
    min-height: var(--uilo-size-44);
    font-size: var(--uilo-font-size-16);
    resize: none;
  }
}

:global(html[data-uilo-touch] .u-mentions__control) {
  min-height: var(--uilo-size-44);
  font-size: var(--uilo-font-size-16);
  resize: none;
}
</style>
