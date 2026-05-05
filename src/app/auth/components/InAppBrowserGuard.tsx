'use client';

import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';

type InAppBrowserGuardProps = {
    children: ReactNode;
};

type InAppBrowserState = {
    isInAppBrowser: boolean;
    source: string | null;
};

const getInAppBrowserState = (): InAppBrowserState => {
    if (typeof navigator === 'undefined') {
        return { isInAppBrowser: false, source: null };
    }

    const ua = navigator.userAgent || '';

    const isLinkedIn = /LinkedInApp/i.test(ua);
    const isInstagram = /Instagram/i.test(ua);
    const isFacebook = /(FBAN|FBAV)/i.test(ua);
    const isAndroidWebView = /; wv\)/i.test(ua) || /\bwv\b/i.test(ua);

    const isIOS = /iPad|iPhone|iPod/i.test(ua);
    const hasSafariToken = /Safari/i.test(ua);
    const hasChromeToken = /Chrome|CriOS/i.test(ua);
    const hasFirefoxToken = /FxiOS/i.test(ua);
    const isIOSWebView = isIOS && !(hasSafariToken || hasChromeToken || hasFirefoxToken);

    if (isLinkedIn) return { isInAppBrowser: true, source: 'LinkedIn' };
    if (isInstagram) return { isInAppBrowser: true, source: 'Instagram' };
    if (isFacebook) return { isInAppBrowser: true, source: 'Facebook' };
    if (isAndroidWebView) return { isInAppBrowser: true, source: 'Android WebView' };
    if (isIOSWebView) return { isInAppBrowser: true, source: 'iOS WebView' };

    return { isInAppBrowser: false, source: null };
};

export function InAppBrowserGuard({ children }: InAppBrowserGuardProps) {
    const [state, setState] = useState<InAppBrowserState | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setState(getInAppBrowserState());
    }, []);

    const detailMessage = useMemo(() => {
        if (!state?.isInAppBrowser) return null;
        if (state.source === 'LinkedIn') {
            return 'Google sign-in is blocked in the LinkedIn in-app browser.';
        }
        if (state.source === 'Instagram') {
            return 'Google sign-in is blocked in the Instagram in-app browser.';
        }
        if (state.source === 'Facebook') {
            return 'Google sign-in is blocked in the Facebook in-app browser.';
        }
        return 'Google sign-in is blocked in this in-app browser.';
    }, [state]);

    const handleCopyLink = async () => {
        if (typeof window === 'undefined') return;
        try {
            if (!navigator.clipboard) {
                throw new Error('Clipboard unavailable');
            }
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            setCopied(false);
            window.prompt('Copy this link:', window.location.href);
        }
    };

    if (!state) {
        return <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950" aria-busy="true" />;
    }

    if (!state.isInAppBrowser) {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center px-6 py-12">
            <div className="max-w-lg w-full rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-xl p-8">
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-900/10 dark:bg-slate-100/10 text-slate-900 dark:text-slate-100 text-2xl mb-6">
                    OPEN
                </div>
                <h1 className="text-2xl sm:text-3xl font-semibold mb-3">
                    Open in browser to continue
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-4">
                    {detailMessage}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                    Tap the <span className="font-semibold text-slate-800 dark:text-slate-200">...</span> menu and choose
                    <span className="font-semibold text-slate-800 dark:text-slate-200"> Open in browser</span> to continue with Google.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                    <button
                        type="button"
                        onClick={handleCopyLink}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                        {copied ? 'Link copied' : 'Copy Link'}
                    </button>
                    <span className="text-xs text-slate-500 dark:text-slate-400 self-center">
                        Paste the link in Chrome or Safari.
                    </span>
                </div>
            </div>
        </div>
    );
}
