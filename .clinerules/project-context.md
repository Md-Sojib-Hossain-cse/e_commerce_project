# E-Commerce Frontend — Master Project Context

## 1. Project Overview

This repository contains the customer-facing frontend of an e-commerce platform.

The application provides a responsive storefront for guests and authenticated customers.

The frontend communicates with a separate backend repository named `e_commerce_backend`.

Main responsibilities:

- Homepage and storefront.
- Product discovery and browsing.
- Category and subcategory navigation.
- Product details.
- Product search and filtering.
- Shopping cart.
- Customer authentication.
- Customer profile and account management.
- Address management.
- Checkout.
- Order history and order details.
- Payment flows.
- Customer reviews and ratings.
- Responsive navigation and reusable UI components.

The goal is to build a scalable, maintainable, responsive, and production-ready storefront.

---

## 2. Technology Stack

Follow the existing dependencies and project configuration.

- Framework: Next.js
- UI library: React
- Language: TypeScript
- Styling: Tailwind CSS
- State management: Redux Toolkit
- API data fetching: RTK Query
- Icons: Lucide React
- Backend communication: REST API
- Authentication: Backend-managed JWT and cookie-based authentication.

Do not install unnecessary packages or replace existing libraries without a clear reason.

---

## 3. Project Scope

### Current Frontend Scope

This repository is exclusively for:

- Guest users.
- Registered customers.
- Customer-facing storefront functionality.

### Out of Scope

Do not build the following in this repository:

- Admin dashboard.
- Super-admin dashboard.
- Admin management panels.
- Super-admin management panels.
- Vendor management dashboard.

The admin and super-admin application will be developed separately and hosted on a separate subdomain or project.

Important:

- The backend still supports administrative functionality.
- Do not remove backend authorization or role protections.
- Do not weaken route protection to make frontend navigation work.
- Preserve existing proxy.ts authorization and customer-route protection behavior.

---

## 4. Frontend Architecture

Follow the existing Next.js App Router architecture.

Use the existing project structure rather than introducing a completely new architecture.

General responsibilities:

### App Router

- Organize routes using the existing App Router conventions.
- Use layouts appropriately.
- Keep server and client components separate where possible.
- Use client components only when browser-side interaction or client-side state is required.
- Follow existing loading, error, and not-found page conventions.

### Components

- Build reusable components.
- Keep components focused on a clear responsibility.
- Avoid unnecessary duplication.
- Separate complex UI sections into smaller components.
- Reuse existing design patterns and styling conventions.

### Hooks

- Put reusable client-side logic in appropriate custom hooks.
- Avoid duplicating API logic inside multiple components.
- Follow React Hooks rules.
- Keep hook dependencies correct.
- Never conditionally call React hooks.

### Services and Utilities

- Reuse centralized API utilities.
- Keep shared helper functions reusable.
- Avoid duplicating business logic between components.

---

## 5. Redux Toolkit and RTK Query

The project uses Redux Toolkit and RTK Query.

### Core Rules

- Use RTK Query for backend/server data.
- Use Redux slices for genuine global client-side state.
- Use React local state for component-specific UI interactions.
- Do not duplicate RTK Query server data inside Redux slices.
- Follow the existing baseApi architecture.
- Inject feature endpoints into the shared baseApi.
- Follow the existing API tag invalidation strategy.

### Expected Redux Structure

Follow the actual existing structure, which may include:

redux/
  api/
    baseApi.ts
  features/
    auth/
      authApi.ts
      authSlice.ts
    user/
      userApi.ts
      userSlice.ts
    cart/
      cartApi.ts
      cartSlice.ts
    category/
      categoryApi.ts
      categorySlice.ts
    product/
      productApi.ts
  store.ts
  hooks.ts
  provider.tsx

This is a reference structure, not permission to duplicate or recreate files that already exist.

### RTK Query Rules

- Define endpoints in their respective feature API files.
- Use the shared baseApi.
- Use appropriate providesTags and invalidatesTags.
- Define accurate request and response types.
- Handle pagination and filtering consistently.
- Avoid unnecessary refetching.
- Use existing loading and error patterns.
- Do not create a separate fetch layer for functionality already handled by RTK Query.

---

## 6. Centralized API Integration

The project uses a centralized API client.

Important conventions:

- Use NEXT_PUBLIC_BASE_API for the backend API base URL.
- Preserve the existing baseApi fallback configuration.
- Use credentials: "include" where required.
- Follow the existing ApiResponse<T> response wrapper.
- Use the existing ApiRequestError and API error handling.
- Preserve the backend response structure.
- Do not hardcode backend URLs in individual components.
- Do not make direct fetch or Axios calls when the existing RTK Query architecture should be used.

Before adding a new endpoint, inspect:

1. The existing API client.
2. The shared baseApi.
3. Related feature API files.
4. Existing response and request types.
5. The actual backend endpoint and response structure.

Never assume the backend response shape without checking it.

---

## 7. Authentication and Authorization

The frontend uses backend-managed authentication.

Authentication functionality includes:

- Login.
- Registration.
- Logout.
- Token refresh.
- Current authenticated user retrieval.
- Customer profile synchronization.

Rules:

- Follow existing cookie and JWT behavior.
- Use credentials: "include" where required.
- Keep authentication state synchronized with backend authentication.
- Follow existing Redux authentication conventions.
- Handle loading and unauthenticated states.
- Preserve proxy.ts.
- Protect customer-only routes appropriately.
- Do not treat frontend route protection as a replacement for backend authorization.
- Never expose tokens or secrets unnecessarily.
- Do not introduce demo authentication or fake login behavior.

Guests must be able to access public storefront pages.

Customer-only pages must follow the existing authentication and route-protection rules.

Do not implement admin or super-admin dashboards here.

---

## 8. TypeScript and Type Definitions

Use TypeScript throughout the application.

Rules:

- Define reusable types in the existing types directory.
- Keep API request types separate from API response types where appropriate.
- Use accurate nullable types.
- Follow actual backend response structures.
- Avoid using any.
- Avoid unnecessary type assertions.
- Use shared types where appropriate.
- Do not duplicate types unnecessarily.
- Keep types synchronized with the actual backend API.

For API response types, follow the existing ApiResponse<T> pattern.

Do not assume a field is always available or non-null without checking the actual response.

---

## 9. Reusable UI Components

Prefer reusable components over duplicated UI.

Examples of reusable components:

- ProductCard.
- ProductGrid.
- ProductCarousel.
- CategoryRail.
- CategorySidebar.
- SearchInput.
- ProductFilters.
- Pagination.
- PriceDisplay.
- RatingDisplay.
- DiscountBadge.
- LoadingSkeleton.
- EmptyState.
- ErrorState.
- ConfirmationDialog.
- Responsive navigation components.

### ProductCard Requirements

The generic ProductCard should support different storefront contexts, including:

- Discount products.
- Today's deals.
- Top-reviewed products.
- Shop page products.
- Related products.
- Featured products.
- New arrivals.

Use a consistent base design with optional configurable display behavior.

Do not create separate duplicated cards when the existing generic component can support the requirement.

Follow the actual Product type and backend response.

---

## 10. UI and UX Standards

Build a polished, consistent, and responsive e-commerce interface.

Requirements:

- Mobile-first responsive design.
- Consistent spacing and typography.
- Clear visual hierarchy.
- Accessible interactive elements.
- Consistent button and input styles.
- Proper image sizing and aspect ratios.
- Smooth but restrained interactions.
- Clear navigation.
- Useful hover and focus states.
- Avoid unnecessary animations.
- Maintain a consistent design system.

Follow the existing color system, Tailwind configuration, and component styling conventions.

Do not introduce a completely different visual design unless requested.

### Required UI States

For data-driven components and pages, consider:

- Initial loading state.
- Background fetching state.
- Error state.
- Empty state.
- Success state.
- Disabled state.
- Authentication-required state.

Do not hide already-loaded content during background refetching unless there is a specific reason.

---

## 11. Product and Category Integration

Products and categories are fetched from the backend.

Rules:

- Use existing RTK Query endpoints.
- Preserve backend filtering and pagination behavior.
- Use actual product and category data.
- Preserve category relationships and slug-based navigation.
- Maintain existing query parameters when updating filters.
- Avoid unnecessary full-page navigation.
- Use Next.js router behavior appropriately.
- Use scroll: false when updating query parameters without wanting the page to jump to the top.
- Follow the existing URL structure.

Product-related sections should reuse shared components wherever practical.

Do not add mock products or hardcoded categories as substitutes for real API data.

---

## 12. Shopping Cart and Checkout

The frontend should integrate with the backend cart and order APIs.

Rules:

- Follow the actual backend cart response.
- Handle guest and authenticated customer behavior according to existing requirements.
- Keep cart data synchronized with RTK Query where appropriate.
- Do not maintain duplicate server cart data in multiple Redux stores.
- Handle quantity updates and item removal.
- Handle unavailable products and stock changes.
- Calculate final order amounts using backend-provided authoritative values.
- Do not trust frontend-calculated totals as final order amounts.
- Follow the backend checkout and payment workflow.

Do not invent checkout business rules.

---

## 13. Error and Loading Handling

Use consistent error handling throughout the application.

Requirements:

- Display useful error messages.
- Handle API failures.
- Handle network errors.
- Handle unauthorized responses.
- Handle empty results.
- Handle missing images.
- Prevent repeated user actions while requests are processing.
- Provide useful loading feedback.
- Avoid exposing internal backend errors to customers.

Reuse existing fallback and skeleton components.

---

## 14. Performance and Best Practices

Follow Next.js and React best practices.

- Use server components when appropriate.
- Avoid unnecessary client components.
- Avoid unnecessary re-renders.
- Use useMemo and useCallback only when beneficial.
- Follow React Hooks rules.
- Optimize image rendering with Next.js Image where appropriate.
- Avoid unnecessarily large client-side bundles.
- Avoid redundant API requests.
- Use pagination or lazy loading where appropriate.
- Preserve existing caching and revalidation behavior.
- Avoid unnecessary state management.

Do not optimize code in a way that makes it unnecessarily complicated.

---

## 15. Mandatory Rules for AI Coding Agents

Before modifying any file:

1. Inspect the existing file.
2. Understand the component or feature.
3. Inspect related components and hooks.
4. Inspect related Redux API endpoints.
5. Inspect existing types.
6. Check the actual backend endpoint and response when relevant.
7. Understand the current design pattern.

When implementing a feature:

- Prefer targeted modifications.
- Preserve existing functionality.
- Reuse existing components.
- Reuse existing hooks and API utilities.
- Follow existing TypeScript conventions.
- Maintain responsive behavior.
- Preserve current routing and query parameters.
- Do not rewrite entire files unnecessarily.
- Do not delete existing code without permission.
- Do not modify backend code from this repository.
- Do not create admin or super-admin dashboards.
- Do not install unnecessary dependencies.
- Do not introduce mock data when real backend integration is required.
- Do not change authentication or authorization architecture without permission.

If a requirement is unclear or a modification may affect existing functionality, ask before making the change.

---

## 16. Testing and Validation

After implementation:

- Check TypeScript errors.
- Run ESLint if configured.
- Run the relevant build command when practical.
- Verify API integration.
- Verify loading, error, and empty states.
- Verify responsive behavior.
- Verify authentication-dependent behavior.
- Verify navigation and query parameters.
- Verify that existing components still work.

Never claim a build, lint check, or test passed unless it was actually executed.

---

## 17. Required Implementation Report

After completing a task, provide:

1. Summary of the implementation.
2. Files created.
3. Files modified.
4. Existing functionality preserved.
5. API endpoints used or added to the frontend.
6. New dependencies, if any.
7. TypeScript validation results.
8. Lint/build/test results.
9. Remaining issues or assumptions.

---

## 18. Most Important Instruction

The actual repository is the source of truth.

This document provides project-level guidelines, but it does not replace inspecting the existing code.

Always inspect existing implementations before making changes.

Preserve the existing architecture, UI patterns, API contracts, Redux structure, authentication behavior, and customer-facing project scope.

Make only the changes necessary to complete the requested task.