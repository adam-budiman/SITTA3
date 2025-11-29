# UI Overhaul Plan: Tailwind CSS

## Goal
Modernize the application UI using Tailwind CSS to achieve a "simple, modern, and kekinian" look as requested.

## Changes Required

### 1. `index.html`
- Add Tailwind CSS CDN: `<script src="https://cdn.tailwindcss.com"></script>`.
- Add FontAwesome CDN for icons (optional but good for modern look).
- Refactor main layout (Header, Nav, Main Content, Footer) using Tailwind classes.
- Use a modern font (Inter or Poppins) via Google Fonts.

### 2. Component Templates Refactoring
All Vue component templates need to be updated to use Tailwind classes.

- **`status-badge.js`**:
  - Use `px-2 py-1 rounded-full text-xs font-medium` base.
  - Colors: `bg-green-100 text-green-800`, `bg-yellow-100 text-yellow-800`, etc.

- **`app-modal.js`**:
  - Use `fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm`.
  - Card: `bg-white rounded-lg shadow-xl max-w-md w-full p-6`.

- **`stock-table.js`**:
  - Table: `min-w-full divide-y divide-gray-200`.
  - Header: `bg-gray-50 px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider`.
  - Cells: `px-6 py-4 whitespace-nowrap`.
  - Form inputs: `mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm`.

- **`do-tracking.js`**:
  - Search bar: Large, centered input with shadow.
  - Timeline: Vertical line with dots using absolute positioning and borders.

- **`order-form.js`**:
  - Card layout with nice padding and shadows.
  - Grid layout for form fields.

### 3. `style.css`
- Remove most custom CSS.
- Keep only essential overrides or custom animations if Tailwind doesn't cover them (e.g., `[v-cloak]`).

## Execution Steps
1. Update `index.html` with CDNs and layout.
2. Refactor `status-badge.js`.
3. Refactor `app-modal.js`.
4. Refactor `stock-table.js`.
5. Refactor `do-tracking.js`.
6. Refactor `order-form.js`.
7. Clean up `style.css`.
8. Verify UI.
