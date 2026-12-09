import type {
  Props as UMentionsProps,
  Emits as UMentionsEmits,
  Slots as UMentionsSlots,
} from './UMentions.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UMentions?: UiloComponentDefault<UMentionsProps, UMentionsEmits, UMentionsSlots>;
  }
}
