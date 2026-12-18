import { UPopover } from '@uilo/kit-popover';
import { mount } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { UMentions, type MentionsOption } from '../src';

const options: MentionsOption[] = [
  { value: 'lin', label: '林晓' },
  { value: 'chen', label: '陈默' },
  { value: 'wang', label: '王宁' },
  { value: 'blocked', label: '已阻塞', disabled: true },
];

const panelOptions = (): HTMLElement[] => [
  ...document.querySelectorAll<HTMLElement>('.u-mentions__option'),
];

afterEach(() => {
  document.documentElement.removeAttribute('data-uilo-touch');
  document.body.innerHTML = '';
});

describe('UMentions', () => {
  it('在触发字符后显示候选并插入分隔符', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '', ariaLabel: '提及成员' },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.setValue('你好 @林');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(1));
    expect(panelOptions()[0]?.textContent).toContain('林晓');

    await textarea.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['你好 林晓 ']);
    expect(wrapper.emitted('select')?.[0]).toEqual([options[0]]);
    expect(textarea.attributes('aria-expanded')).toBe('false');
    wrapper.unmount();
  });

  it('键盘上下移动并跳过禁用项', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '' },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.setValue('@');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(4));

    await textarea.trigger('keydown', { key: 'ArrowDown' });
    await textarea.trigger('keydown', { key: 'ArrowDown' });
    await textarea.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['王宁 ']);
    wrapper.unmount();
  });

  it('筛选候选并触发 search', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '' },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.setValue('@陈');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(1));
    expect(wrapper.emitted('search')?.at(-1)).toEqual(['陈']);
    await textarea.trigger('keydown', { key: 'Tab' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['陈默 ']);
    wrapper.unmount();
  });

  it('支持自定义触发字符、分隔符与关闭筛选', async () => {
    const wrapper = mount(UMentions, {
      props: {
        options: [
          { value: 'bug', label: '缺陷' },
          { value: 'docs', label: '文档' },
        ],
        modelValue: '',
        trigger: '#',
        split: ',',
        filterable: false,
      },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.setValue('提示 #');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(2));
    await textarea.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['提示 缺陷,']);
    wrapper.unmount();
  });

  it('加载中显示状态并保留候选', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '', loading: true },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.setValue('@');
    await vi.waitFor(() => expect(document.querySelector('.u-mentions__status')).not.toBeNull());
    expect(panelOptions()).toHaveLength(4);
    expect(textarea.attributes('aria-busy')).toBe('true');
    wrapper.unmount();
  });

  it('禁用与只读时不打开候选', async () => {
    const disabled = mount(UMentions, {
      props: { options, modelValue: '@', disabled: true },
      attachTo: document.body,
    });
    await disabled.find('textarea').trigger('keydown', { key: 'ArrowDown' });
    expect(document.querySelector('.u-mentions__option')).toBeNull();
    expect(disabled.find('textarea').attributes('disabled')).toBeDefined();
    disabled.unmount();

    const readonly = mount(UMentions, {
      props: { options, modelValue: '@', readOnly: true },
      attachTo: document.body,
    });
    await readonly.find('textarea').setValue('@林');
    expect(document.querySelector('.u-mentions__option')).toBeNull();
    expect(readonly.classes()).toContain('is-readonly');
    readonly.unmount();
  });

  it('暴露 focus 与内部组件实例', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '' },
      attachTo: document.body,
    });
    const exposed = wrapper.vm as unknown as {
      root: HTMLElement | null;
      textarea: HTMLTextAreaElement | null;
      focus: () => void;
      subComponents: { popover: unknown };
    };
    expect(exposed.root).toBe(wrapper.find('.u-mentions').element);
    expect(exposed.textarea).toBe(wrapper.find('textarea').element);
    exposed.focus();
    expect(document.activeElement).toBe(wrapper.find('textarea').element);
    expect(exposed.subComponents).toHaveProperty('popover');
    wrapper.unmount();
  });

  it('触屏使用输入框下方内联列表并点选回填', async () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '' },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.setValue('@林');
    await vi.waitFor(() => expect(document.querySelector('.u-mentions__inline')).not.toBeNull());
    expect(document.querySelector('.u-drawer')).toBeNull();
    expect(wrapper.element.contains(document.querySelector('.u-mentions__inline'))).toBe(true);
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

    panelOptions()[0]?.click();
    await vi.waitFor(() => expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['林晓 ']));
    expect(document.querySelector('.u-mentions__inline')).toBeNull();
    wrapper.unmount();
  });

  it('prefix 支持多触发符', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '', prefix: ['#', '@'] },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.setValue('@林');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(1));
    await textarea.setValue('#陈');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(1));
    expect(panelOptions()[0]?.textContent).toContain('陈默');
    wrapper.unmount();
  });

  it('whole 模式 Backspace 整块删除提及', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '你好 林晓 ', whole: true },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    const element = textarea.element as HTMLTextAreaElement;
    element.focus();
    element.setSelectionRange(element.value.length, element.value.length);
    await textarea.trigger('keydown', { key: 'Backspace' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['你好 ']);
    wrapper.unmount();
  });

  it('无候选时展示空态', async () => {
    const wrapper = mount(UMentions, {
      props: { options: [], modelValue: '', emptyText: '无候选' },
      attachTo: document.body,
    });
    await wrapper.find('textarea').setValue('@');
    await vi.waitFor(() =>
      expect(document.querySelector('.u-mentions__empty')?.textContent).toContain('无候选'),
    );
    expect(wrapper.find('textarea').attributes('aria-expanded')).toBe('true');
    wrapper.unmount();
  });

  it('filterOption 自定义候选过滤', async () => {
    const wrapper = mount(UMentions, {
      props: {
        options,
        modelValue: '',
        filterOption: (query: string, option: MentionsOption) =>
          String(option.value).startsWith(query),
      },
      attachTo: document.body,
    });
    await wrapper.find('textarea').setValue('@li');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(1));
    expect(panelOptions()[0]?.textContent).toContain('林晓');
    wrapper.unmount();
  });

  it('validateSearch 返回 false 时关闭候选', async () => {
    const wrapper = mount(UMentions, {
      props: {
        options,
        modelValue: '',
        split: ',',
        validateSearch: (query: string) => !query.includes(' '),
      },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.setValue('@林');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(1));
    await textarea.setValue('@林 ');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(0));
    wrapper.unmount();
  });

  it('invalid 与 required 写入 ARIA 与状态 class', () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '', invalid: true, required: true },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    expect(textarea.attributes('aria-invalid')).toBe('true');
    expect(textarea.attributes('aria-required')).toBe('true');
    expect(wrapper.classes()).toContain('is-invalid');
    wrapper.unmount();
  });

  it('size 写入尺寸 class', () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '', size: 'lg' },
      attachTo: document.body,
    });
    expect(wrapper.classes()).toContain('u-mentions--lg');
    wrapper.unmount();
  });

  it('option/empty/loading 插槽可渲染', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '' },
      attachTo: document.body,
      slots: {
        option: ({ option }: { option: MentionsOption }) =>
          h('span', { class: 'custom-mention' }, option.label),
      },
    });
    await wrapper.find('textarea').setValue('@林');
    await vi.waitFor(() => expect(document.querySelector('.custom-mention')).not.toBeNull());
    wrapper.unmount();

    const emptyWrapper = mount(UMentions, {
      props: { options: [], modelValue: '' },
      attachTo: document.body,
      slots: { empty: () => h('span', { class: 'custom-empty' }, '无候选') },
    });
    await emptyWrapper.find('textarea').setValue('@');
    await vi.waitFor(() => expect(document.querySelector('.custom-empty')).not.toBeNull());
    emptyWrapper.unmount();

    const loadingWrapper = mount(UMentions, {
      props: { options, modelValue: '', loading: true },
      attachTo: document.body,
      slots: { loading: () => h('span', { class: 'custom-loading' }, '加载中') },
    });
    await loadingWrapper.find('textarea').setValue('@');
    await vi.waitFor(() => expect(document.querySelector('.custom-loading')).not.toBeNull());
    loadingWrapper.unmount();
  });

  it('触发 focus/blur 事件', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '' },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.trigger('focus');
    expect(wrapper.emitted('focus')).toHaveLength(1);
    await textarea.trigger('blur');
    expect(wrapper.emitted('blur')).toHaveLength(1);
    wrapper.unmount();
  });

  it('外部 modelValue 变化同步到输入框', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '' },
      attachTo: document.body,
    });
    await wrapper.setProps({ modelValue: '你好' });
    await vi.waitFor(() =>
      expect((wrapper.find('textarea').element as HTMLTextAreaElement).value).toBe('你好'),
    );
    wrapper.unmount();
  });

  it('多个触发符同时出现时取更靠近光标的一个', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '', prefix: ['long', 'x'] },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.setValue('long x');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(4));
    expect(textarea.attributes('aria-expanded')).toBe('true');

    await textarea.setValue('x hello long');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(4));
    expect(textarea.attributes('aria-expanded')).toBe('true');
    wrapper.unmount();
  });

  it('桌面气泡打开时测量光标位置并同步面板样式', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '', mobileMode: 'popover' },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.setValue('@');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(4));
    await vi.waitFor(() => {
      const panel = document.querySelector<HTMLElement>('.u-popover');
      expect(panel?.style.top).toMatch(/px$/);
      expect(panel?.style.width).toMatch(/px$/);
      expect(wrapper.find('.u-mentions__mirror').attributes('style')).toContain('pre-wrap');
    });
    wrapper.unmount();
  });

  it('关闭状态下方向键重新计算上下文并打开候选', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '@' },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    const element = textarea.element as HTMLTextAreaElement;
    element.focus();
    element.setSelectionRange(1, 1);
    await textarea.trigger('keydown', { key: 'ArrowDown' });
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(4));
    expect(textarea.attributes('aria-expanded')).toBe('true');
    wrapper.unmount();
  });

  it('Escape 关闭已打开的候选面板', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '' },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    await textarea.setValue('@');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(4));
    await textarea.trigger('keydown', { key: 'Escape' });
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(0));
    expect(textarea.attributes('aria-expanded')).toBe('false');
    wrapper.unmount();
  });

  it('打开后光标移动与点击会同步上下文', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '', mobileMode: 'popover' },
      attachTo: document.body,
    });
    const textarea = wrapper.find('textarea');
    textarea.element.addEventListener('click', (event) => event.stopPropagation());
    await textarea.setValue('@');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(4));
    await textarea.trigger('keyup', { key: 'ArrowLeft' });
    await textarea.trigger('keyup', { key: 'Home' });
    await textarea.trigger('keyup', { key: 'Shift' });
    await textarea.trigger('click');
    await nextTick();
    expect(textarea.attributes('aria-expanded')).toBe('true');
    wrapper.unmount();
  });

  it('内部 popover 的 open 变化联动面板状态', async () => {
    const wrapper = mount(UMentions, {
      props: { options, modelValue: '', mobileMode: 'popover' },
      attachTo: document.body,
    });
    const popover = wrapper.findComponent(UPopover);
    const textarea = wrapper.find('textarea');
    popover.vm.$emit('update:open', true);
    await nextTick();
    expect(textarea.attributes('aria-expanded')).toBe('false');

    await textarea.setValue('@');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(4));
    popover.vm.$emit('update:open', true);
    await nextTick();
    expect(textarea.attributes('aria-expanded')).toBe('true');

    popover.vm.$emit('update:open', false);
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(0));
    expect(textarea.attributes('aria-expanded')).toBe('false');
    wrapper.unmount();
  });
});
