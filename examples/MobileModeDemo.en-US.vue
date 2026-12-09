<script setup lang="ts">
import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Auto</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="auto"
        placeholder="Type @ to follow the input capability"
        aria-label="Auto panel"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Popover</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="popover"
        placeholder="Type @ to always use a popover"
        aria-label="Popover panel"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Inline list</h3>
      <UMentions
        :options="options"
        :rows="2"
        mobile-mode="inline"
        placeholder="Type @ to always render below the field"
        aria-label="Inline list panel"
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
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
