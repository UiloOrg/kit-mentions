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
      <h3 class="demo-item__title">Bottom (default)</h3>
      <UMentions
        :options="options"
        placement="bottom"
        :rows="2"
        placeholder="Type @ to open downward"
        aria-label="Bottom panel"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Top</h3>
      <UMentions
        :options="options"
        placement="top"
        :rows="2"
        placeholder="Type @ to open upward"
        aria-label="Top panel"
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
