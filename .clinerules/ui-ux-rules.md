# Frontend UI and UX Development Rules

## 1. UI/UX Overview

This project is a customer-facing e-commerce storefront.

The interface must be:

- Modern.
- Clean.
- Responsive.
- Accessible.
- Consistent.
- User-friendly.
- Performance-conscious.

Prioritize shopping usability, product discovery, clear product information, and a smooth checkout experience.

## 2. Existing Design System

Before creating or modifying UI:

1. Inspect existing components.
2. Inspect Tailwind configuration.
3. Inspect global CSS.
4. Inspect existing colors and design tokens.
5. Inspect typography.
6. Inspect spacing conventions.
7. Inspect existing responsive breakpoints.

Rules:

- Preserve the existing visual identity.
- Reuse existing design tokens.
- Maintain consistent typography.
- Maintain consistent spacing.
- Avoid introducing conflicting styles.
- Do not redesign unrelated pages.

Do not invent a new color system when an existing one is already established.

## 3. Responsive Design

All customer-facing pages and components must work across:

- Mobile.
- Tablet.
- Laptop.
- Desktop.
- Wide desktop screens.

Rules:

- Follow mobile-first principles.
- Avoid horizontal overflow.
- Use appropriate responsive grids.
- Scale typography appropriately.
- Ensure touch-friendly interactions.
- Keep navigation usable on small screens.
- Handle long product names and descriptions.
- Ensure images preserve their intended aspect ratios.

Do not optimize only for desktop.

## 4. E-Commerce Homepage

The homepage should prioritize product discovery.

Common sections may include:

- Hero banner.
- Category navigation.
- Featured products.
- Today's deals.
- Discount products.
- New arrivals.
- Best sellers.
- Top-reviewed products.
- Promotional banners.

Rules:

- Reuse existing section components.
- Use generic product cards.
- Keep section spacing consistent.
- Avoid unnecessary visual clutter.
- Make section headings clear.
- Provide meaningful navigation to product listings.
- Do not introduce mock products when backend data is required.

Only implement sections that are part of the actual project requirements.

## 5. Product Display and Product Cards

Product cards should present important shopping information clearly.

Depending on the context, display:

- Product image.
- Product name.
- Regular price.
- Sale price.
- Discount percentage.
- Brand.
- Rating.
- Relevant product badges.
- Wishlist or cart actions where implemented.

Rules:

- Maintain a consistent card layout.
- Avoid unnecessary text.
- Keep image proportions consistent.
- Handle missing images.
- Ensure price hierarchy is clear.
- Make product navigation intuitive.
- Avoid displaying unavailable information as real data.

Reuse the generic ProductCard component across different sections.

## 6. Product Details Page

The product details experience should provide:

- Product images and gallery.
- Product name.
- Brand information where available.
- Regular and sale prices.
- Discount information.
- Product description.
- Available variants.
- Size selection where relevant.
- Stock or availability information.
- Quantity selection.
- Add-to-cart action.
- Relevant delivery information.
- Related products.

Rules:

- Make purchase actions easy to find.
- Validate required selections before adding to cart.
- Display useful feedback after actions.
- Handle unavailable variants.
- Preserve backend stock and availability rules.

Do not invent product specifications.

## 7. Navigation and Search

Navigation should help customers find products quickly.

Consider:

- Header navigation.
- Category navigation.
- Search input.
- Mobile navigation.
- Breadcrumbs.
- Category sidebar.
- Product filters.

Rules:

- Preserve existing URL patterns.
- Use category slugs where appropriate.
- Preserve unrelated query parameters.
- Use clear navigation labels.
- Make search accessible.
- Avoid unnecessary page reloads.
- Maintain appropriate browser history behavior.

## 8. Product Filtering and Sorting

Provide clear and intuitive filtering.

Possible filters:

- Category.
- Brand.
- Price range.
- Availability.
- Product attributes.
- Ratings.
- Sorting.

Rules:

- Only expose filters supported by the backend.
- Keep filter state synchronized with URL parameters where appropriate.
- Make active filters visible.
- Provide clear filter-reset behavior.
- Avoid unnecessarily complicated filter interfaces.
- Preserve existing filters when updating a single filter.

## 9. Loading, Empty, and Error States

All data-driven interfaces should handle:

### Loading

- Use skeletons where appropriate.
- Match the shape of the expected content.
- Avoid unnecessary layout shifts.

### Empty

- Explain that no results are available.
- Provide useful next actions.
- Avoid displaying blank sections without explanation.

### Error

- Display understandable messages.
- Provide retry functionality where practical.
- Avoid exposing internal API errors.

### Background Refetch

- Preserve cached content where possible.
- Avoid replacing existing content with full-page skeletons during background updates.
- Use subtle indicators if needed.

## 10. Forms and Validation UX

Forms must be easy to understand and complete.

Rules:

- Provide meaningful labels.
- Display validation errors near the relevant fields.
- Preserve user input when practical.
- Show submission loading states.
- Prevent accidental repeated submissions.
- Use appropriate input types.
- Provide clear success and failure feedback.
- Make required fields understandable.

Frontend validation improves usability but does not replace backend Zod validation.

## 11. Cart and Checkout UX

The shopping cart and checkout should minimize friction.

Rules:

- Clearly display product quantities.
- Make quantity updates understandable.
- Provide item removal confirmation where appropriate.
- Show subtotal and relevant charges clearly.
- Display coupon feedback.
- Show shipping and payment information.
- Provide clear order confirmation.
- Handle unavailable products and price changes.
- Prevent repeated submissions.

The backend is authoritative for final pricing and order calculations.

## 12. Feedback and Interaction

Use consistent feedback patterns.

Examples:

- Toast notifications.
- Confirmation dialogs.
- Inline form errors.
- Loading indicators.
- Disabled buttons.
- Success messages.

Rules:

- Reuse existing feedback components.
- Keep messages concise.
- Avoid excessive notifications.
- Provide clear feedback for important customer actions.
- Do not use color alone to communicate status.

## 13. Accessibility

Follow accessible UI practices.

Rules:

- Use semantic HTML.
- Provide accessible labels.
- Use descriptive image alt text.
- Support keyboard navigation.
- Provide visible focus states.
- Use sufficient contrast.
- Make dialogs and menus accessible.
- Use buttons for actions and links for navigation.
- Support appropriate screen-reader behavior.

## 14. Animation and Visual Effects

Keep animations subtle and purposeful.

Rules:

- Prefer lightweight CSS transitions where appropriate.
- Respect reduced-motion preferences.
- Avoid unnecessary animation libraries.
- Do not introduce excessive motion.
- Do not sacrifice performance.
- Avoid distracting hover effects.

## 15. Image Handling

Rules:

- Use Next.js Image where appropriate.
- Preserve image aspect ratios.
- Use suitable object-fit behavior.
- Provide meaningful alt text.
- Handle missing or broken image URLs.
- Follow the existing remote image configuration.
- Avoid oversized image rendering.
- Avoid layout shifts.

## 16. UI Performance

Rules:

- Avoid unnecessary Client Components.
- Avoid unnecessary re-renders.
- Use pagination or lazy loading where appropriate.
- Avoid loading unnecessary content.
- Preserve existing caching behavior.
- Avoid large client-side dependencies.
- Optimize images.
- Keep interactions responsive.

## 17. AI Agent UI Modification Rules

Before modifying UI:

1. Inspect the existing page.
2. Inspect related components.
3. Inspect global styles and design tokens.
4. Inspect responsive behavior.
5. Inspect relevant API data.
6. Understand the existing user experience.

During implementation:

- Preserve the current visual identity.
- Reuse existing components.
- Make targeted changes.
- Do not redesign unrelated sections.
- Do not introduce mock data for real API sections.
- Do not install unnecessary libraries.
- Do not modify backend code.
- Do not build admin or super-admin interfaces in this repository.

After implementation:

- Check desktop layout.
- Check mobile layout.
- Check tablet layout.
- Check loading, error, and empty states.
- Check TypeScript.
- Run lint/build checks where available.

## 18. Final UI/UX Principle

The goal is a consistent, accessible, responsive shopping experience.

Improve usability without unnecessarily changing the existing design system.

Preserve existing functionality and visual conventions unless the requested task explicitly requires a redesign.
