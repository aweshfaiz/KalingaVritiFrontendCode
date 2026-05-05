/** @type {import('next').NextConfig} */

const isDev = process.env.NODE_ENV === 'development';

/**
 * Content Security Policy Configuration
 * 
 * SECURITY NOTE: 'unsafe-inline' is currently required for:
 * - Tailwind CSS (inline styles)
 * - Next.js hydration scripts
 * 
 * FUTURE IMPROVEMENT: Implement nonce-based CSP in middleware:
 * 1. Generate a cryptographically random nonce per request
 * 2. Inject nonce into script-src: "script-src 'self' 'nonce-{randomValue}'"
 * 3. Pass nonce to pages via headers or context
 * 4. Add nonce attribute to all <script> tags
 * 
 * See: https://nextjs.org/docs/app/building-your-application/configuring/content-security-policy
 */
const cspDirectives = [
  "default-src 'self'",
  // Next.js requires unsafe-eval in dev for Fast Refresh
  isDev
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' blob: https://unpkg.com https://cdn.jsdelivr.net"
    : "script-src 'self' 'unsafe-inline' blob: https://unpkg.com https://cdn.jsdelivr.net", // TODO: Replace with nonce-based CSP
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", // Tailwind requires inline styles
  // Allow images from OAuth providers (Google, GitHub, Facebook avatars)
  "img-src 'self' data: blob: https://*.supabase.co https://lh3.googleusercontent.com https://avatars.githubusercontent.com https://platform-lookaside.fbsbx.com https:",
  "font-src 'self' https://fonts.gstatic.com data:",
  "connect-src 'self' blob: https://*.supabase.co wss://*.supabase.co https://unpkg.com https://cdn.jsdelivr.net https://*.mux.com https://direct-uploads.oci-us-ashburn-1-vop1.production.mux.com",
  "media-src 'self' blob: https://stream.mux.com https://*.mux.com https://*.fastly.mux.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
  "frame-src 'self'",
  "worker-src 'self' blob: https://unpkg.com https://cdn.jsdelivr.net",
  "manifest-src 'self'",
];

const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  // Next.js Image optimization
  images: {
    unoptimized: true,
    // Allow private IPs in development (Supabase via NAT64)
    dangerouslyAllowSVG: true,
    remotePatterns: [
      // Supabase Storage - specific project hostname
      {
        protocol: 'https',
        hostname: 'ecpgwnhfpfotctloaclj.supabase.co',
      },
      // Also allow any supabase.co subdomain
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      },
      // Allow arbitrary HTTPS images (link previews)
      {
        protocol: 'https',
        hostname: '**',
      },
      // Google OAuth avatars
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      // GitHub avatars
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
      // Facebook profile pictures
      {
        protocol: 'https',
        hostname: 'platform-lookaside.fbsbx.com',
      },
    ],
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Prevent clickjacking
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          // Prevent MIME sniffing
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          // Control referrer information
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          // Content Security Policy
          {
            key: 'Content-Security-Policy',
            value: cspDirectives.join('; '),
          },
          // Permissions Policy - disable unused browser features
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=()',
          },
          // HSTS - enforce HTTPS (handled by Vercel, but explicit)
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

