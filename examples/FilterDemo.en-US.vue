<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
  { value: 'liu', label: 'Liu Yang' },
];
const customValue = ref('');
const validateValue = ref('');
const lastSearch = ref('');

const filterByValue = (query: string, option: MentionsOption): boolean =>
  String(option.value).startsWith(query.toLowerCase());
const validateSearch = (text: string): boolean => !text.includes(' ');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Custom filtering</h3>
      <UMentions
        id="mentions-custom-filter"
        v-model="customValue"
        :options="options"
        :filter-option="filterByValue"
        placeholder="Type @l to match the value prefix"
        aria-label="Custom filtering"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Validate the query</h3>
      <p class="demo-item__hint">The candidate panel closes once the query contains a space.</p>
      <UMentions
        id="mentions-validate"
        v-model="validateValue"
        :options="options"
        :validate-search="validateSearch"
        placeholder="Type @Lin then a space"
        aria-label="Validate query"
        @search="lastSearch = $event"
      />
      <p class="demo-item__hint">Current query: {{ lastSearch || '—' }}</p>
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

.demo-item__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
