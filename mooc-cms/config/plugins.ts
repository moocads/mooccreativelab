import type { Core } from '@strapi/strapi';

const allowedMediaTypes = [
  'image/*',
  'video/*',
  'audio/*',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.*',
  'text/plain',
  'text/csv',
];

const deniedTypes = [
  'image/svg+xml',
  'application/vnd.microsoft.portable-executable',
  'application/x-msdownload',
  'application/x-msdos-program',
  'application/x-executable',
  'application/x-dosexec',
  'application/x-sh',
  'text/x-shellscript',
  'application/x-mach-binary',
];

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
  'users-permissions': {
    config: {
      jwtManagement: 'refresh',
      sessions: {
        httpOnly: true,
      },
    },
  },
  upload: {
    config: {
      // S3 when AWS_BUCKET is set (production); local /public/uploads otherwise.
      ...(env('AWS_BUCKET')
        ? {
            provider: 'aws-s3',
            providerOptions: {
              // Shared bucket with the old site: everything from this CMS lives under its own prefix.
              rootPath: env('AWS_ROOT_PATH', 'mooc-cms'),
              baseUrl: env('CDN_URL', undefined),
              s3Options: {
                credentials: {
                  accessKeyId: env('AWS_ACCESS_KEY_ID'),
                  secretAccessKey: env('AWS_ACCESS_SECRET'),
                },
                region: env('AWS_REGION'),
                params: {
                  Bucket: env('AWS_BUCKET'),
                  // Leave AWS_ACL empty if the bucket has ACLs disabled (Object Ownership: bucket owner enforced).
                  ...(env('AWS_ACL') ? { ACL: env('AWS_ACL') } : {}),
                },
              },
            },
            actionOptions: { upload: {}, uploadStream: {}, delete: {} },
          }
        : {}),
      security: {
        allowedTypes: allowedMediaTypes,
        deniedTypes,
      },
    },
  },
});

export default config;
