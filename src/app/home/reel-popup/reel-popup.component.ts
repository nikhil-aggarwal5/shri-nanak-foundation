import { Component, computed, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';

/**
 * Paste your reel links here (newest first), e.g.
 *   'https://www.instagram.com/reel/C1a2B3cD4eF/'
 * If left empty, the profile embed is shown (posts inside it open in a new tab).
 */
// https://www.instagram.com/reel//?knvt=YmVicDF3MWt5Zmpr
// https://www.instagram.com/reel//?avpt=MW5sbzZjcjR2MzEyeA==
const REEL_URLS: string[] = ['Dhhs3C3gD8O', 'DhVJUnMA7S6'];
const REEL_CODES = REEL_URLS
    .map(u => u.match(/\/(?:reel|reels|p)\/([\w-]+)/)?.[1] ?? u.trim())
    .filter(Boolean);
const INSTAGRAM_HANDLE = 'shrinanakfoundation';

@Component({
    selector: 'app-reel-popup',
    templateUrl: './reel-popup.component.html',
    styleUrl: './reel-popup.component.scss'
})
export class ReelPopupComponent {
    private readonly sanitizer = inject(DomSanitizer);
    // Instagram embeds are browser-only; skip them during SSR/prerender.
    protected readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

    protected readonly open = signal(false);
    protected readonly index = signal(0);
    protected readonly count = REEL_CODES.length;
    protected readonly profileUrl = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

    protected readonly src = computed(() => {
        const code = REEL_CODES[this.index()];
        const url = code
            ? `https://www.instagram.com/reel/${code}/embed`
            : `https://www.instagram.com/${INSTAGRAM_HANDLE}/embed`;
        return this.sanitizer.bypassSecurityTrustResourceUrl(url);
    });

    protected toggle(): void { this.open.update(v => !v); }
    protected close(): void { this.open.set(false); }
    protected next(): void { this.index.update(i => (i + 1) % this.count); }
    protected prev(): void { this.index.update(i => (i - 1 + this.count) % this.count); }
}
