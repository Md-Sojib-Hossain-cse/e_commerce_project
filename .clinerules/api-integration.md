# Frontend API Integration Rules

## 1. API Integration Overview

The frontend communicates with a separate backend repository:

`e_commerce_backend`

The frontend uses:

- Next.js.
- TypeScript.
- Redux Toolkit.
- RTK Query.
- A centralized API client.
- REST APIs.
- Cookie-based authentication where configured.

The backend is the source of truth for business data and business rules.

## 2. Centralized API Architecture

Follow the existing API integration structure.

Expected architecture may include:

redux/
├── api/
│ └── baseApi.ts
├── features/
│ ├── auth/
│ │ ├── authApi.ts
│ │ └── authSlice.ts
│ ├── user/
│ │ └── userApi.ts
│ ├── cart/
│ │ └── cartApi.ts
│ ├── category/
│ │ └── categoryApi.ts
│ └── product/
│ └── productApi.ts
├── store.ts
├── hooks.ts
└── provider.tsx

This is a reference structure. Inspect the existing implementation before creating files.

## 3. Centralized API Client

Use the existing centralized API client.

Important conventions:

- NEXT_PUBLIC_BASE_API for the backend API base URL.
- Existing baseApi fallback behavior.
- credentials: "include" where required.
- ApiResponse<T> response wrapper.
- ApiRequestError for API failures.
- Existing error normalization.

Rules:

- Never hardcode backend URLs inside individual components.
- Do not create duplicate API clients.
- Do not bypass the centralized API client without a clear reason.
- Preserve existing headers and credential behavior.
- Do not expose private environment variables to the browser.

## 4. RTK Query

Use RTK Query for backend/server data.

Rules:

- Inject endpoints into the existing baseApi.
- Use feature-specific API files.
- Follow existing endpoint naming conventions.
- Define accurate request and response types.
- Use appropriate providesTags and invalidatesTags.
- Avoid duplicate API requests.
- Preserve existing cache behavior.
- Use generated hooks where appropriate.

Do not create a new createApi instance for each feature when the shared baseApi should be used.

## 5. API Request Types

Define request types accurately.

Rules:

- Keep query types separate from response types.
- Use appropriate optional properties.
- Use string, number, and boolean values supported by the centralized API client.
- Serialize Date values before passing them as query parameters.
- Follow the actual backend query parameter names.
- Avoid unnecessary type assertions.

Example:

```ts
type TProductQuery = {
  page?: number
  limit?: number
  searchTerm?: string
  category?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  publishedAtFrom?: string
  publishedAtTo?: string
  sortBy?: string
  sortOrder?: "asc" | "desc"
}
```

Use only parameters supported by the actual backend endpoint.

## 6. API Response Types

Always inspect the actual backend response before defining types.

Rules:

- Follow ApiResponse<T>.
- Match the actual data structure.
- Handle nullable fields correctly.
- Handle optional relations correctly.
- Use accurate enum types.
- Match pagination metadata.
- Avoid assuming every response contains the same shape.

Example:

```ts
type TGetProducts = {
  result: TProduct[]
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}
```

This is only an example. Confirm the actual backend response.

Do not silently remove or alter response wrappers.

## 7. transformResponse

Use transformResponse when appropriate to normalize the backend response.

Rules:

- Follow the actual API client response.
- Avoid unnecessary transformations.
- Do not discard pagination metadata.
- Keep transformed types accurate.
- Throw or propagate errors consistently with existing API conventions.

Do not transform a response into an array if the UI requires its metadata.

## 8. Cache Management

Use RTK Query tags appropriately.

Examples:

- User.
- Cart.
- Category.
- Product.
- Order.
- Address.

Rules:

- Provide tags for fetched resources.
- Invalidate tags after relevant mutations.
- Avoid invalidating unrelated endpoints.
- Avoid unnecessary refetching.
- Preserve cached content during background refetching.

Follow existing tag naming and configuration.

## 9. Authentication Integration

Authentication must follow the existing backend workflow.

Expected operations may include:

- Login.
- Registration.
- Logout.
- Token refresh.
- Current user retrieval.

Rules:

- Use existing authApi endpoints.
- Use credentials: "include" where required.
- Synchronize authentication state with backend responses.
- Follow existing cookie handling.
- Preserve proxy.ts.
- Handle expired sessions.
- Handle unauthorized responses appropriately.
- Do not introduce demo authentication.
- Do not store sensitive tokens in insecure browser storage.

The backend remains responsible for authentication and authorization.

## 10. API Error Handling

Handle:

- Validation errors.
- Unauthorized responses.
- Forbidden responses.
- Not-found responses.
- Conflict responses.
- Rate-limit responses.
- Server errors.
- Network errors.

Rules:

- Use existing ApiRequestError behavior.
- Display customer-friendly messages.
- Avoid exposing internal server details.
- Preserve useful error information for debugging.
- Avoid duplicating error handling in every component.

## 11. API Data and Redux State

Follow these rules strictly:

### Server Data

Use RTK Query for:

- Products.
- Categories.
- Brands.
- Cart.
- User profile.
- Orders.
- Addresses.
- Other backend resources.

### Global Client State

Use Redux slices only when shared client-side state is required.

### Local State

Use React state for component-specific interactions.

Never copy RTK Query data into Redux slices without a clear reason.

## 12. Pagination, Search, and Filtering

Rules:

- Follow backend query parameter names.
- Preserve existing URL query parameters where appropriate.
- Validate pagination inputs.
- Use backend pagination metadata.
- Avoid downloading all records unnecessarily.
- Debounce search inputs where appropriate.
- Avoid duplicate requests for unchanged parameters.
- Keep sorting and filtering consistent with backend behavior.

## 13. Backend Integration Restrictions

This repository is frontend-only.

Rules:

- Do not modify backend code.
- Do not invent backend endpoints.
- Do not invent response properties.
- Do not change API contracts independently.
- Do not bypass backend validation.
- Do not calculate authoritative order totals on the frontend.
- Ask for backend changes or clarification when an API does not support the required functionality.

If a required endpoint is missing, explain the gap rather than silently implementing a fake API.

## 14. AI Agent Workflow

Before adding or modifying an API feature:

1. Inspect baseApi.
2. Inspect the centralized API client.
3. Inspect related feature API files.
4. Inspect related TypeScript types.
5. Inspect backend endpoint behavior or available API documentation.
6. Inspect the components consuming the API.

After implementation:

- Verify generated hooks.
- Verify response types.
- Verify request parameter types.
- Verify tag behavior.
- Run TypeScript checks.
- Run lint/build checks where available.
- Report files changed and validation results.

## 15. Final Principle

The backend is the source of truth.

Use the centralized API architecture and existing RTK Query setup.

Never invent API behavior or change the backend contract from the frontend repository.
