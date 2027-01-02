import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UMentions',
      slug: 'mentions',
      siteId: 'kit',
      sitePath: 'components/mentions',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '1.0.1',
      examplesOrder: [
        'BasicDemo',
        'SizesDemo',
        'StatesDemo',
        'TriggerDemo',
        'FilterDemo',
        'WholeDemo',
        'SlotsDemo',
        'EventsDemo',
        'InnerDemo',
        'PlacementDemo',
        'MobileModeDemo',
      ],
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
