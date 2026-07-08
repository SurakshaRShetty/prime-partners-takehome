# README — Prime Partners Take-Home Assignment

## Python bugs (invoice_utils.py)

1. **SQL injection in `get_invoices_for_client`** — the original code built
   the SQL query using an f-string, inserting `client_name` directly into
   the query text. This means someone could type something like
   `x' OR '1'='1` as the name and trick the query into returning every
   invoice in the database, not just one client's. Fixed by using a
   parameterized query (`?` placeholder) instead, so the value is always
   treated as data, never as part of the SQL itself.

2. **Off-by-one error in `calculate_invoice_total`** — the loop used
   `range(len(line_items) - 1)`, which skips the last item in the list every
   time, undercharging on every invoice with more than one line item.
   Fixed by removing the `- 1`, so the loop covers every item.

3. **Rounding precision issue** — the function used `round(total)` with no
   decimal places, which drops the cents entirely (e.g., $1050.50 becomes
   $1050 or $1051). For a finance product this is a real problem, not just
   a display issue. Fixed with `round(total, 2)` to keep it accurate to
   the cent.

## React issues (InvoiceList.jsx)

1. **Search lagging by one keystroke** — `handleSearch` called
   `setSearchTerm(...)` and then immediately used `searchTerm` on the next
   line to filter. Since state updates in React don't apply immediately,
   the filter was always using the previous value, not what was just
   typed. Fixed by storing the typed value in a local variable first and
   filtering with that, instead of relying on the (stale) state value.

2. **Missing `key` prop on list items** — the `<li>` elements rendered
   from `.map()` had no `key`, which React needs to track each item
   correctly, especially as the list changes. Fixed by adding
   `key={inv.id}`, assuming each invoice has a unique `id` field.

## Part C — RAG Design Answer

See [design-answer.md](./design-answer.md) for the full answer to the RAG chatbot design question.

## Assumptions

- Assumed each invoice object has a unique `id` field, used for the React
  `key` prop.
- Assumed reasonable defaults for the database schema in `invoice_utils.py`
  since the exact schema wasn't given.

## What I'd do differently with more time

- For the Python side, I'd look into using `decimal.Decimal` instead of
  plain floats for money calculations, since floating-point math can
  introduce small rounding errors that add up in a financial product.
- I'd add some basic tests for the bug fixes (especially the SQL query and
  the total calculation) to make sure they don't regress later.
