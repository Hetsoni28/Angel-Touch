/**
 * A hairline of gold across the top of the screen that fills as you read down the page.
 * Pure CSS (.scroll-line in globals.css); browsers without scroll timelines don't show it.
 */
export function ScrollProgress() {
  return <div aria-hidden="true" className="scroll-line fixed top-0 left-0 right-0 h-[2px] bg-[#edc179] origin-left z-[60] pointer-events-none" />
}
