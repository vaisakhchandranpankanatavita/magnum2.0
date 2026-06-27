# New Page

Creates a new page component at `src/pages/$ARGUMENTS.tsx` with all required boilerplate: SEO helmet, layout wrapper, TypeScript props, and stubbed sections.

```typescript
// File: src/pages/$ARGUMENTS.tsx
import { SEO } from '@/components/seo/SEO'
import { Container } from '@/components/ui/Container'

export default function $ARGUMENTS() {
  return (
    <>
      <SEO
        title="$ARGUMENTS | Magnum Innovations"
        description="TODO: write a description under 160 characters for $ARGUMENTS."
        canonicalPath="/TODO-add-path"
      />

      <Container className="py-8 lg:py-12">
        {/* Section 1: Hero / Page Header */}
        <section className="mb-12">
          <h1 className="font-display font-bold text-fluid-3xl text-neutral-800">
            $ARGUMENTS
          </h1>
          <p className="text-neutral-500 mt-2 text-fluid-base">
            TODO: subtitle
          </p>
        </section>

        {/* Section 2: Main Content */}
        <section className="mb-12">
          {/* TODO: add content */}
        </section>

        {/* Section 3: CTA */}
        <section>
          {/* TODO: add call-to-action */}
        </section>
      </Container>
    </>
  )
}
```

After creating the file, remind the user to:
1. Add the route in `src/App.tsx`: `<Route path="/TODO-path" element={<$ARGUMENTS />} />`
2. Add a nav link in `src/components/layout/Navbar.tsx` if it should appear in the menu
3. Replace all `TODO` placeholders with real content
4. Update `canonicalPath` to the actual URL path
