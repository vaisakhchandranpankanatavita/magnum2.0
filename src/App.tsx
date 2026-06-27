import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Spinner } from '@/components/ui/Spinner'

const Home             = lazy(() => import('@/pages/Home'))
const Products         = lazy(() => import('@/pages/Products'))
const ProductDetail    = lazy(() => import('@/pages/ProductDetail'))
const Cart             = lazy(() => import('@/pages/Cart'))
const Checkout         = lazy(() => import('@/pages/Checkout'))
const OrderConfirmation = lazy(() => import('@/pages/OrderConfirmation'))
const About            = lazy(() => import('@/pages/About'))
const Contact          = lazy(() => import('@/pages/Contact'))
const Admin            = lazy(() => import('@/pages/Admin'))
const NotFound         = lazy(() => import('@/pages/NotFound'))

function PageFallback() {
  return (
    <div className="flex justify-center py-32">
      <Spinner size="lg" />
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/"                   element={<Home />} />
          <Route path="/products"           element={<Products />} />
          <Route path="/products/:slug"     element={<ProductDetail />} />
          <Route path="/cart"               element={<Cart />} />
          <Route path="/checkout"           element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/about"              element={<About />} />
          <Route path="/contact"            element={<Contact />} />
          <Route path="/admin"              element={<Admin />} />
          <Route path="*"                   element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
