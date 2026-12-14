import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'UMentions',
      slug: 'mentions',
      siteId: 'kit',
      sitePath: 'components/mentions',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '0.1.0',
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
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
