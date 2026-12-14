/** Which parts of the site show the public header, footer and WhatsApp button. */

/** Sign-in pages fill the whole screen and carry their own logo and way back. */
export const isAuthPage = (path: string) => /^\/(login|register|forgot-password|reset-password)\/?$/.test(path)

/** Signed-in areas and the Studio are tools, not marketing pages. */
export const isSignedInArea = (path: string) => /^\/(studio|admin|customer|account|dashboard)(\/|$)/.test(path)
