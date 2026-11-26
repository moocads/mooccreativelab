import type { Core } from '@strapi/strapi';

const RETENTION_DAYS = 365;

export default {
  /** Daily 03:30 (server time): delete Momo transcripts older than 12 months. Leads are kept. */
  purgeOldMomoConversations: {
    task: async ({ strapi }: { strapi: Core.Strapi }) => {
      const cutoff = new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000).toISOString();
      const conversations = strapi.documents('api::momo-conversation.momo-conversation');
      let deleted = 0;
      for (;;) {
        const batch = await conversations.findMany({ filters: { createdAt: { $lt: cutoff } }, fields: ['documentId'], limit: 100 });
        if (batch.length === 0) break;
        for (const item of batch) {
          await conversations.delete({ documentId: item.documentId });
          deleted += 1;
        }
      }
      if (deleted > 0) strapi.log.info(`[momo] purged ${deleted} conversations older than ${RETENTION_DAYS} days`);
    },
    options: { rule: '30 3 * * *' },
  },
};
