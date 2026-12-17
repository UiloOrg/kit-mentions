import '../../../../commons/tokens/src/styles/tokens.css';

import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import EventsDemo from '../../examples/EventsDemo.vue';
import FilterDemo from '../../examples/FilterDemo.vue';
import InnerDemo from '../../examples/InnerDemo.vue';
import MobileModeDemo from '../../examples/MobileModeDemo.vue';
import PlacementDemo from '../../examples/PlacementDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';
import SlotsDemo from '../../examples/SlotsDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';
import TriggerDemo from '../../examples/TriggerDemo.vue';
import WholeDemo from '../../examples/WholeDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

const demos = {
  basic: BasicDemo,
  sizes: SizesDemo,
  states: StatesDemo,
  trigger: TriggerDemo,
  filter: FilterDemo,
  whole: WholeDemo,
  slots: SlotsDemo,
  events: EventsDemo,
  inner: InnerDemo,
  placement: PlacementDemo,
  mobileMode: MobileModeDemo,
  coverage: CoverageDemo,
} as const;

const key = new URLSearchParams(window.location.search).get('demo') ?? 'basic';
createApp(demos[key as keyof typeof demos] ?? BasicDemo).mount('#app');
