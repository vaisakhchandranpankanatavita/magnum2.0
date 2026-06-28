import { useState } from 'react'
import { SEO } from '@/components/seo/SEO'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Product } from '@/types'
import { fetchProducts } from '@/hooks/useProducts'
import { formatPrice } from '@/utils/formatPrice'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api'

export default function Admin() {
  const queryClient = useQueryClient()
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products', 'all'],
    queryFn: fetchProducts,
  })

  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null)
  
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    }
  })

  const saveMutation = useMutation({
    mutationFn: async (product: Partial<Product>) => {
      const isNew = !product.id
      const method = isNew ? 'POST' : 'PUT'
      const url = isNew ? `${API_URL}/products` : `${API_URL}/products/${product.id}`
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...product,
          id: product.id || `prd-${Date.now()}` // generate id if new
        })
      })
      if (!res.ok) throw new Error('Failed to save')
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      setEditingProduct(null)
    }
  })

  return (
    <div className="bg-bg min-h-screen text-text-primary p-8 pt-24">
      <SEO title="Admin Dashboard | Magnum" description="Admin management" canonicalPath="/admin" noindex />
      
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-display font-bold">Product Management</h1>
          <button 
            onClick={() => setEditingProduct({})} 
            className="bg-primary text-black px-4 py-2 rounded-lg font-bold hover:bg-primary-hover"
          >
            + Add Product
          </button>
        </div>

        {editingProduct && (
          <div className="bg-surface border border-border rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">{editingProduct.id ? 'Edit Product' : 'New Product'}</h2>
            <form 
              onSubmit={(e) => {
                e.preventDefault()
                const fd = new FormData(e.currentTarget)
                const data: any = Object.fromEntries(fd.entries())
                data.price = Number(data.price)
                data.inStock = fd.get('inStock') === 'on'
                data.isFeatured = fd.get('isFeatured') === 'on'
                // Reconstruct partial product
                saveMutation.mutate({ ...editingProduct, ...data })
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div>
                <label className="block text-sm text-text-secondary mb-1">Name</label>
                <input required name="name" defaultValue={editingProduct.name} className="w-full bg-bg border border-border rounded p-2" />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">Slug</label>
                <input required name="slug" defaultValue={editingProduct.slug} className="w-full bg-bg border border-border rounded p-2" />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">Category Slug</label>
                <input required name="categorySlug" defaultValue={editingProduct.categorySlug} className="w-full bg-bg border border-border rounded p-2" />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">Price (₹)</label>
                <input required type="number" name="price" defaultValue={editingProduct.price} className="w-full bg-bg border border-border rounded p-2" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-text-secondary mb-1">Short Description</label>
                <textarea required name="shortDescription" defaultValue={editingProduct.shortDescription} className="w-full bg-bg border border-border rounded p-2 h-20" />
              </div>
              <div className="flex gap-4 md:col-span-2 mt-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="inStock" defaultChecked={editingProduct.inStock !== false} />
                  In Stock
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="isFeatured" defaultChecked={editingProduct.isFeatured} />
                  Featured
                </label>
              </div>
              <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                <button type="button" onClick={() => setEditingProduct(null)} className="px-4 py-2 border border-border rounded hover:bg-surface">Cancel</button>
                <button type="submit" disabled={saveMutation.isPending} className="px-4 py-2 bg-primary text-black rounded font-bold hover:bg-primary-hover">
                  {saveMutation.isPending ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          {isLoading ? (
            <div className="p-8 text-center text-text-secondary">Loading products...</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-bg/50">
                  <th className="p-4 font-medium text-text-secondary">Product</th>
                  <th className="p-4 font-medium text-text-secondary">Category</th>
                  <th className="p-4 font-medium text-text-secondary">Price</th>
                  <th className="p-4 font-medium text-text-secondary">Status</th>
                  <th className="p-4 font-medium text-text-secondary text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id} className="border-b border-border hover:bg-bg/30">
                    <td className="p-4">
                      <div className="font-bold text-text-primary">{product.name}</div>
                      <div className="text-xs text-text-muted">{product.slug}</div>
                    </td>
                    <td className="p-4 text-sm text-text-secondary">{product.categorySlug}</td>
                    <td className="p-4 text-sm text-primary">{formatPrice(product.price)}</td>
                    <td className="p-4 text-sm">
                      {product.inStock ? (
                        <span className="text-accent-emerald bg-accent-emerald/10 px-2 py-1 rounded">In Stock</span>
                      ) : (
                        <span className="text-accent-orange bg-accent-orange/10 px-2 py-1 rounded">Out of Stock</span>
                      )}
                    </td>
                    <td className="p-4 text-right space-x-3">
                      <button 
                        onClick={() => setEditingProduct(product)}
                        className="text-text-secondary hover:text-primary text-sm transition-colors"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => {
                          if (confirm(`Delete ${product.name}?`)) deleteMutation.mutate(product.id)
                        }}
                        className="text-accent-orange hover:text-red-400 text-sm transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}
