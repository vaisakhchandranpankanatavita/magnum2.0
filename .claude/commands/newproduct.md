# New Product

Adds a new product entry to `src/data/products.ts`. The argument should be a JSON object or a plain-English description of the product.

## What to do

1. Read `src/data/products.ts` to understand the existing product structure.
2. Read `src/types/index.ts` to confirm the `Product` interface.
3. Create a new `Product` object following these rules:
   - `id`: format `inc-XXX`, `deh-XXX`, or `pou-XXX` depending on category, incrementing from the last existing ID.
   - `slug`: kebab-case version of the product name (use `slugify()` logic: lowercase, replace spaces with `-`, strip special chars).
   - `categorySlug`: one of `'egg-incubators' | 'food-dehydrators' | 'poultry-equipment'`.
   - `price`: integer in **paise** (₹1 = 100 paise). Example: ₹8,499 → `849900`.
   - `compareAtPrice`: optional, same paise format.
   - `images`: use a relevant Unsplash URL as placeholder if no real image provided.
   - `specs`: `Record<string, string>` — use the conventional keys for the category (see CLAUDE.md §2 and existing products for reference).
   - `features`: array of strings, each starting with a benefit or feature highlight.
   - `inStock`: `true` by default unless told otherwise.
4. Append the new product object to the `products` array in `src/data/products.ts`.
5. Run `npm run build` to confirm TypeScript compiles cleanly.
6. Report the new product's `id` and `slug` so the user can link to it at `/products/<slug>`.

## Spec: $ARGUMENTS
