/**
 * Treatment category keys (as stored in Sanity) and the labels shown on the
 * Treatments page. A plain module, so server code (llms.txt, structured data)
 * can import it as well as the client catalogue.
 */
export const CATEGORY_MAP: Record<string, string> = {
  'threading': '1. Threading',
  'bleach-dtan': '2. Bleach / D-Tan',
  'clean-up': '3. Clean Up',
  'waxing': '4. Waxing',
  'facial': '5. Facial & Aroma Therapy',
  'skin': '6. Skin Care',
  'shirodhara': '7. Shirodhara',
  'hair-cut': '8. Hair Cut',
  'scalp-analysis-hair-regrowth': '9. Scalp Analysis & Hair Regrowth',
  'hair-treatments': '10. Hair Treatments',
  'technical-style-services': '11. Technical & Style Services',
  'special-hair-care': '12. Special Hair Care',
  'hair-care-style': '13. Hair Care & Style',
  'hair-spa': '14. Hair Spa',
  'body-scrub': '15. Body Scrub',
  'body-wrap': '16. Body Wrap',
  'steam-bath': '17. Steam Bath',
  'hand-feet-care': '18. Hand & Feet Care',
  'body-care-spa': '19. Body Care & Spa',
  'body-spa': '20. Body Spa',
  'family-makeup': '21. All Family Makeup Services',
  'occasion-makeup': '22. Engagement / Occasion Makeup',
  'bridal-makeup': '23. Bridal Makeup Services',
  'bridal-packages': '24. Bridal Packages',
  'nail-art': '25. Nail Art Services',
}

/** Category label without its menu number: "5. Facial & Aroma Therapy" → "Facial & Aroma Therapy". */
export function categoryName(key: string): string {
  return (CATEGORY_MAP[key] ?? key).replace(/^\d+\.\s*/, '')
}
