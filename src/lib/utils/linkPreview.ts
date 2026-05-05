export interface LinkPreview {
    url: string;
    title: string | null;
    description: string | null;
    imageUrl: string | null;
}

const urlPattern = /https?:\/\/[\w.-]+(?:\.[\w.-]+)+(?:\:[0-9]{2,5})?(?:[\w\-._~:/?#[\]@!$&'()*+,;=%]*)?/gi;

export function findFirstUrl(text: string): string | null {
    if (!text) return null;
    const match = text.match(urlPattern);
    return match?.[0] ?? null;
}

function decodeHtmlEntities(value: string): string {
    return value
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');
}

export function parseLinkPreviewFromHtml(html: string, url: string): LinkPreview {
    const resolveUrl = (value: string | null) => {
        if (!value) return null;
        try {
            return new URL(value, url).toString();
        } catch {
            return value;
        }
    };

    const getMeta = (pattern: RegExp) => {
        const match = html.match(pattern);
        if (!match) return null;
        return decodeHtmlEntities(match[1].trim());
    };

    const title =
        getMeta(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["'][^>]*>/i) ||
        getMeta(/<meta[^>]+name=["']twitter:title["'][^>]+content=["']([^"']+)["'][^>]*>/i) ||
        getMeta(/<title[^>]*>([^<]+)<\/title>/i);

    const description =
        getMeta(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["'][^>]*>/i) ||
        getMeta(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["'][^>]*>/i) ||
        getMeta(/<meta[^>]+name=["']twitter:description["'][^>]+content=["']([^"']+)["'][^>]*>/i);

    const imageUrl =
        getMeta(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["'][^>]*>/i) ||
        getMeta(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["'][^>]*>/i);

    return {
        url,
        title: title || null,
        description: description || null,
        imageUrl: resolveUrl(imageUrl),
    };
}

export function buildFallbackPreview(url: string): LinkPreview {
    const hostname = (() => {
        try {
            return new URL(url).hostname;
        } catch {
            return url;
        }
    })();

    return {
        url,
        title: hostname,
        description: null,
        imageUrl: null,
    };
}
