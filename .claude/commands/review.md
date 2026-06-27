# Code Review

Runs a thorough code review of the current working tree. Checks for TypeScript errors, unused imports, missing mobile styles, missing alt tags, hardcoded colors, and missing SEO tags.

## Steps

### 1. TypeScript check
Run `npx tsc --noEmit` and report every error with file, line, and error message. Stop and fix critical type errors before continuing.

### 2. Unused imports
Search all `.tsx` and `.ts` files under `src/` for imports that are declared but never used. Report them as a list: `file:line — import name`.

### 3. Missing mobile styles
Review all page components in `src/pages/` and section components in `src/components/home/`. Check:
- Does every grid/flex layout have a mobile-first base (1-column or stacked) before `sm:`/`md:` breakpoints?
- Are there any fixed widths (`w-[Xpx]`) without a responsive override?
- Are tap targets less than `min-h-[2.75rem]` on interactive elements?

Report violations as a list.

### 4. Missing alt tags
Search all `.tsx` files for `<img` elements. Flag any that:
- Are missing `alt` entirely
- Have `alt=""` but are not decorative (i.e. they convey content)
- Have non-descriptive alt text like `alt="image"` or `alt="photo"`

### 5. Hardcoded colors
Search all `.tsx` and `.css` files for hardcoded hex colors (`#[0-9a-fA-F]{3,6}`), `rgb(`, or `hsl(` values outside of `tokens.css` and `tailwind.config.js`. Report each occurrence.

### 6. Missing SEO / Helmet tags
Check every file in `src/pages/`. Each must contain a `<SEO` component as its first child. Flag any page that:
- Is missing `<SEO` entirely
- Has `<SEO` but is missing `title`, `description`, or `canonicalPath` props
- Is a transactional page (Cart, Checkout, OrderConfirmation) without `noindex`

### 7. Summary report
Output a structured report:
```
## TypeScript: X errors
## Unused imports: X found
## Mobile style issues: X found
## Missing/bad alt tags: X found
## Hardcoded colors: X found
## Missing SEO tags: X found

[detailed findings per category]
```

Fix any issues that are safe and obvious (unused imports, missing `noindex`, missing `alt=""`). For anything structural, list it and ask the user to confirm before changing.
