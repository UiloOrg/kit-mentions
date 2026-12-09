<script setup lang="ts">
import { ref } from 'vue';

import { UMentions, type MentionsOption } from '@uilo/kit-mentions';

const options: MentionsOption[] = [
  { value: 'lin', label: 'Lin Xiao' },
  { value: 'chen', label: 'Chen Mo' },
  { value: 'wang', label: 'Wang Ning' },
];
const disabledValue = ref('@Lin Xiao ');
const readonlyValue = ref('@Chen Mo ');
const invalidValue = ref('');
const loadingValue = ref('');
const emptyValue = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled and read-only</h3>
      <UMentions
        id="mentions-disabled"
        v-model="disabledValue"
        :options="options"
        disabled
        aria-label="Disabled mention input"
      />
      <UMentions
        id="mentions-readonly"
        v-model="readonlyValue"
        :options="options"
        read-only
        aria-label="Read-only mention input"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Invalid and required</h3>
      <UMentions
        id="mentions-invalid"
        v-model="invalidValue"
        :options="options"
        invalid
        required
        placeholder="Type @ to see the invalid state"
        aria-label="Invalid mention input"
        aria-describedby="mentions-invalid-help"
      />
      <p id="mentions-invalid-help" class="demo-item__hint">
        This field is required and the current value is invalid.
      </p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Loading</h3>
      <UMentions
        id="mentions-loading"
        v-model="loadingValue"
        :options="options"
        loading
        placeholder="Type @ to see the loading state"
        aria-label="Loading mention input"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty state</h3>
      <UMentions
        id="mentions-empty"
        v-model="emptyValue"
        :options="[]"
        empty-text="No candidates"
        placeholder="Type @ to see the empty state"
        aria-label="Empty mention input"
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
