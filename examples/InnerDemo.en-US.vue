<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];
const subComponents = {
  popover: {
    props: { panelClass: 'demo-mentions-panel' },
  },
};
</script>

<template>
  <div class="demo">
    <UMentions
      :options="options"
      :sub-components="subComponents"
      :rows="2"
      placeholder="Type @ to use a custom panel"
      aria-label="Internal components"
    />
    <p class="demo-item__hint">Add a panelClass to the internal popover through subComponents.</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
  width: 100%;
  max-width: calc(460 * var(--uilo-unit));
}

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
