<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];
const value = ref('');
const loadingValue = ref('');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Custom candidate</h3>
      <UMentions
        id="mentions-slots"
        v-model="value"
        :options="options"
        placeholder="Type @ to see custom candidates"
        aria-label="Candidate slot"
      >
        <template #option="{ option }">
          <span class="demo-option-label">{{ option.label }}</span>
          <span class="demo-option-value">{{ option.value }}</span>
        </template>
      </UMentions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Loading</h3>
      <UMentions
        id="mentions-slots-loading"
        v-model="loadingValue"
        :options="options"
        loading
        placeholder="Type @ to see the loading slot"
        aria-label="Loading slot"
      >
        <template #loading>Loading candidates…</template>
      </UMentions>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty state</h3>
      <UMentions
        id="mentions-slots-empty"
        v-model="emptyValue"
        :options="[]"
        placeholder="Type @ to see the empty slot"
        aria-label="Empty slot"
      >
        <template #empty>No members to mention</template>
      </UMentions>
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
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-option-label {
  flex: 1;
  min-width: 0;
}

.demo-option-value {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
