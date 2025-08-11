
# Mini Ticketing App

A simple React + Vite app for creating, viewing, and searching support tickets using local state.

## Setup

```bash
npm install
npm run dev


## 1. Component Structure

I broke the app into small, reusable components to keep logic and UI responsibilities separate. `TicketForm` handles creation, `SearchBar` handles filtering input, `TicketList` renders the filtered data, and `TicketItem` displays a single ticket. `TicketCounter` provides dynamic counts. This approach improves maintainability and clarity, and each component is reusable and testable in isolation.

---

## 2. State Management

The main state (`tickets`, `searchQuery`) lives in the `App` component, as it is the common parent of all components that depend on or modify that state. State is passed down via props. I chose local state and `useState` as it's simple and suits the scale of the app, per the requirement to avoid global state libraries.

---

## 3. Performance Considerations

With 1,000+ tickets, performance might drop due to re-renders and filtering. To optimize, I'd memoize filtered tickets using `useMemo`, paginate the ticket list, and consider virtualized lists (`react-window`). Additionally, debouncing the search input and breaking large lists into chunks would prevent UI lag.

---

## 4. Search Behavior

Currently, the search is basic and case-insensitive. To improve UX, I’d:
- Add debounce (e.g., `lodash.debounce`) to reduce re-renders on each keystroke.
- Highlight matching keywords in results.
- Make search smarter with fuzzy matching or support for multiple fields (priority, status).

---

## 5. What Did You Google or Use GPT For?

I used GPT to help design a clean component structure and to double-check my fix for the broken `TicketCounter`. I also searched for optimal list rendering strategies (e.g., virtualization) when planning for the performance question. I did not copy code blindly but adapted based on understanding.

---

## 6. TicketCounter Bug Fix

**Problem:** The original code either crashed or showed incorrect counts.

**Issue:**
- It assumed `tickets` was always defined.
- It filtered by `ticket.status !== 'closed'`, but new tickets had no status field unless explicitly added.

**Fix:**
- Added `status: 'open'` when creating new tickets.
- Added a default prop `tickets = []` to avoid crashes.
- Corrected filter to `status === 'open'` for clarity.

```js
function TicketCounter({ tickets = [] }) {
  const openCount = tickets.filter(ticket => ticket.status === 'open').length;
  return <div>You have {openCount} open tickets</div>;
}
