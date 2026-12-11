import { defineE2EConfig } from '@uilo/config/test/playwright';

export default defineE2EConfig({ port: 4187, webServerTimeout: 120 });
