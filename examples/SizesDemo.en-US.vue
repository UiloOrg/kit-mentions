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
    <UMentions
      :options="options"
      size="sm"
      :rows="2"
      placeholder="Small, type @ to mention"
      aria-label="Small"
    />
    <UMentions
      :options="options"
      size="md"
      :rows="2"
      placeholder="Medium, type @ to mention"
      aria-label="Medium"
    />
    <UMentions
      :options="options"
      size="lg"
      :rows="2"
      placeholder="Large, type @ to mention"
      aria-label="Large"
    />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: calc(460 * var(--uilo-unit));
}
</style>
