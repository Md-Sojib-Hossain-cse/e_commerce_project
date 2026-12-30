# Frontend Component Development Rules

## 1. Component Architecture

This project uses React and Next.js with TypeScript.

All components must follow a reusable, modular, maintainable architecture.

Core principles:
- Reusability.
- Single responsibility.
- Separation of concerns.
- Consistent UI behavior.
- Type safety.
- Maintainability.
- Responsive design.

Always inspect existing components before creating new ones.

## 2. Component Organization

Follow the existing project folder structure.

Typical organization may include:

components/
├── common/
├── layout/
├── shared/
├── home/
├── product/
├── category/
├── cart/
├── checkout/
├── auth/
├── account/
└── fallback/

This is an organizational reference, not a requirement to create all these folders.

Rules:
- Keep components in appropriate feature directories.
- Avoid placing every component in one directory.
- Keep shared components separate from feature-specific components.
- Follow existing naming conventions.
- Avoid duplicate components with similar responsibilities.

## 3. Component Responsibility

Each component should have one clear primary responsibility.

Examples:

- ProductCard: Display a product.
- ProductGrid: Display a collection of products.
- ProductCarousel: Display horizontally navigable products.
- CategoryRail: Display category navigation.
- CategorySidebar: Display hierarchical category navigation.
- PriceDisplay: Display product pricing.
- RatingDisplay: Display ratings.
- DiscountBadge: Display discount information.

Avoid components that handle too many unrelated responsibilities.

## 4. Reusable Product Components

ProductCard should be designed as a generic reusable component.

It may be used in:
- Discount products.
- Today's deals.
- Top-reviewed products.
- Featured products.
- New arrivals.
- Shop pages.
- Related products.
- Search results.

Rules:
- Maintain a consistent base design.
- Use optional props for context-specific behavior.
- Support appropriate badges and labels.
- Handle missing images.
- Handle sale and regular prices.
- Support product navigation.
- Preserve responsive behavior.
- Avoid duplicating the same card implementation.

Do not introduce unnecessary configuration complexity.

## 5. Props and TypeScript

Rules:
- Define explicit prop types.
- Avoid `any`.
- Use reusable types where appropriate.
- Keep optional and required props accurate.
- Handle nullable values.
- Avoid unnecessary type assertions.
- Prefer composition over large collections of boolean props when appropriate.

Example:

```tsx
type ProductCardProps = {
  product: TProduct
  showDiscount?: boolean
  showRating?: boolean
  showBadge?: boolean
}
```

Use the actual project product type rather than inventing a duplicate.

## 6. Server and Client Components

Follow Next.js App Router conventions.

Rules:
- Prefer Server Components by default.
- Use `"use client"` only when client-side functionality is required.
- Use Client Components for browser interactions, local state, event handlers, and client-side hooks.
- Keep client boundaries as small as practical.
- Do not convert entire pages to Client Components unnecessarily.
- Do not use browser-only APIs in Server Components.

## 7. State Management

Use the appropriate state management solution.

### RTK Query
For server data:
- Products.
- Categories.
- Brands.
- User information.
- Cart data.
- Orders.
- Other backend resources.

### Redux Slices
For genuinely global client-side state.

### React Local State
For:
- Modal visibility.
- Accordion expansion.
- Tabs.
- Temporary form state.
- Component-specific interactions.

Do not duplicate RTK Query server data in Redux slices.

## 8. Component Composition

Rules:
- Prefer smaller components when they improve clarity.
- Avoid unnecessary deeply nested components.
- Use composition for flexible shared components.
- Avoid excessive prop drilling.
- Reuse shared layouts and wrappers.
- Avoid unnecessary abstraction for simple UI.

## 9. Loading, Error, and Empty States

Data-driven components should handle:

- Initial loading.
- Background fetching.
- Error.
- Empty results.
- Missing images.
- Disabled interactions.

Rules:
- Reuse existing skeleton components.
- Preserve existing content during background refetching where appropriate.
- Do not display fake data during loading.
- Provide meaningful empty-state messages.
- Provide appropriate retry behavior when available.

## 10. Component Performance

Rules:
- Avoid unnecessary re-renders.
- Avoid unnecessary state.
- Use memoization only when beneficial.
- Avoid unnecessary useMemo and useCallback.
- Use stable keys when rendering lists.
- Follow React Hooks rules.
- Never call hooks conditionally.
- Keep effects focused and avoid unnecessary effects.

Do not sacrifice readability for premature optimization.

## 11. Component Styling

- Use existing Tailwind CSS conventions.
- Reuse existing design tokens and shared styles.
- Maintain consistent spacing.
- Follow responsive design requirements.
- Use accessible HTML elements.
- Preserve existing visual identity.
- Avoid unnecessary inline styles.
- Avoid duplicated styling logic.

## 12. Accessibility

Components should:
- Use semantic HTML.
- Provide accessible labels.
- Support keyboard interaction.
- Use appropriate focus states.
- Provide alt text for meaningful images.
- Use accessible button and link elements.
- Avoid relying only on color to communicate meaning.

## 13. AI Agent Rules

Before creating a component:
1. Search for existing components with similar responsibilities.
2. Inspect existing design patterns.
3. Inspect relevant types.
4. Inspect related API hooks.
5. Understand where the component will be used.

During implementation:
- Reuse existing components.
- Avoid duplicate implementations.
- Preserve existing behavior.
- Do not delete unrelated code.
- Do not install unnecessary libraries.
- Do not introduce mock data for real API functionality.
- Do not modify backend code.

After implementation:
- Check TypeScript.
- Check lint.
- Verify responsive behavior.
- Verify loading, error, and empty states.
- Report files created and modified.

## 14. Final Principle

Build components that are reusable when reuse provides real value.

Do not over-engineer simple components.

The existing project structure and design conventions take precedence over examples in this document.