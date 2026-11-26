import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Middlewares => {
  const bucket = env('AWS_BUCKET', '');
  const region = env('AWS_REGION', '');
  const cdn = env('CDN_URL', '');
  // Let the admin panel preview images and videos stored in S3 / the CDN.
  const mediaHosts = [
    bucket && region ? `${bucket}.s3.${region}.amazonaws.com` : '',
    bucket ? `${bucket}.s3.amazonaws.com` : '',
    cdn ? new URL(cdn).host : '',
  ].filter(Boolean);

  return [
    'strapi::logger',
    'strapi::errors',
    {
      name: 'strapi::security',
      config: {
        contentSecurityPolicy: {
          useDefaults: true,
          directives: {
            'connect-src': ["'self'", 'https:'],
            'img-src': ["'self'", 'data:', 'blob:', 'market-assets.strapi.io', ...mediaHosts],
            'media-src': ["'self'", 'data:', 'blob:', 'market-assets.strapi.io', ...mediaHosts],
            upgradeInsecureRequests: null,
          },
        },
      },
    },
    'strapi::cors',
    'strapi::poweredBy',
    'strapi::query',
    'strapi::body',
    'strapi::session',
    'strapi::favicon',
    'strapi::public',
  ];
};

export default config;
