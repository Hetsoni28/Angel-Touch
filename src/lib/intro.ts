/**
 * Welcome intro gate.
 * ─────────────────────────────────────────────────────────────────────────────
 * This tiny script runs in the browser as the page is parsed, BEFORE React
 * hydrates. If the visitor hasn't seen the intro this session (and hasn't asked
 * for reduced motion), it injects a style tag that shows the intro overlay and
 * locks scrolling. That way the homepage never flashes before the intro appears.
 *
 * It is a plain <script> in the root layout's <head>, so it runs on every page load
 * (it only acts on the homepage) and before anything is painted. next/script's
 * "beforeInteractive" waits for the Next.js code: on a phone the homepage showed for
 * about a second first. (In a page component a raw <script> would not run when React
 * renders that page in the browser, and React warns about it.)
 *
 * The WelcomeAnimation component removes the style tag when the intro ends.
 * Kept in a plain (non-"use client") module so the server page can import it.
 */
export const INTRO_STORAGE_KEY = 'angelTouchWelcomeSeen'
export const INTRO_STYLE_ID = 'at-intro-pending'
/** Fired on window when the intro starts to open onto the page (the home hero waits for it). */
export const INTRO_REVEAL_EVENT = 'at-intro-open'

export const INTRO_GATE_SCRIPT = `try{if(location.pathname==='/'&&!sessionStorage.getItem('${INTRO_STORAGE_KEY}')&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var s=document.createElement('style');s.id='${INTRO_STYLE_ID}';s.textContent='.at-intro{display:flex!important}html{overflow:hidden}';document.head.appendChild(s)}}catch(e){}`
