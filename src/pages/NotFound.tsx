import { SEO } from '@/components/seo/SEO'
import { Container } from '@/components/ui/Container'
import { LinkButton } from '@/components/ui/LinkButton'

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist."
        canonicalPath="/404"
        noindex
      />
      <Container className="py-24 text-center space-y-5">
        <p className="text-7xl font-display font-bold text-neutral-200">404</p>
        <h1 className="font-display font-bold text-fluid-3xl text-neutral-800">Page Not Found</h1>
        <p className="text-neutral-500">The page you're looking for doesn't exist or has been moved.</p>
        <div className="flex flex-wrap gap-4 justify-center pt-2">
          <LinkButton to="/">Go Home</LinkButton>
          <LinkButton to="/products" variant="outline">Browse Products</LinkButton>
        </div>
      </Container>
    </>
  )
}
