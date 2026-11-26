import type { Core } from '@strapi/strapi';

/** Locales used by mooc-web: English (default) and Chinese. */
const EXTRA_LOCALES = [{ code: 'zh', name: 'Chinese (zh)' }];

type LocaleService = {
  find: (params?: Record<string, unknown>) => Promise<{ code: string }[]>;
  create: (locale: { code: string; name: string }) => Promise<unknown>;
};

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    try {
      const locales = strapi.plugin('i18n').service('locales') as unknown as LocaleService;
      const existing = (await locales.find()).map((locale) => locale.code);
      for (const locale of EXTRA_LOCALES) {
        if (!existing.includes(locale.code)) {
          await locales.create(locale);
          strapi.log.info(`[bootstrap] added locale ${locale.code}`);
        }
      }
    } catch (error) {
      strapi.log.warn(`[bootstrap] could not ensure locales: ${String(error)}`);
    }
  },
};
