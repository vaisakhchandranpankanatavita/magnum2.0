import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Product } from '@/types'
import { fetchProducts, API_URL } from '@/hooks/useProducts'
import { formatPrice } from '@/utils/formatPrice'
import ImageUploader from '@/components/ImageUploader'

interface AdminProps {
  onLogout: () => void
}

type EditState = Partial<Product> & { images: string[] }

export default function Admin({ onLogout }: AdminProps) {
  const queryClient = useQueryClient()
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products', 'all'],
    queryFn: fetchProducts,
  })

  const [editing, setEditing] = useState<EditState | null>(null)

  const openNew = () => setEditing({ images: [] })
  const openEdit = (p: Product) => setEditing({ ...p })
  const close = () => setEditing(null)

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  })

  const saveMutation = useMutation({
    mutationFn: async (product: EditState) => {
      const isNew = !product.id
      const method = isNew ? 'POST' : 'PUT'
      const url = isNew ? `${API_URL}/products` : `${API_URL}/products/${product.id}`
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...product, id: product.id || `prd-${Date.now()}` }),
      })
      if (!res.ok) throw new Error('Failed to save')
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      close()
    },
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!editing) return
    const fd = new FormData(e.currentTarget)
    const compareAt = fd.get('compareAtPrice') as string
    saveMutation.mutate({
      ...editing,
      name: fd.get('name') as string,
      slug: fd.get('slug') as string,
      categorySlug: fd.get('categorySlug') as Product['categorySlug'],
      price: Number(fd.get('price')),
      compareAtPrice: compareAt ? Number(compareAt) : undefined,
      shortDescription: fd.get('shortDescription') as string,
      inStock: fd.get('inStock') === 'on',
      isFeatured: fd.get('isFeatured') === 'on',
    })
  }

  return (
    <div className="bg-bg min-h-screen text-text-primary p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-text-primary">
              Product Management
            </h1>
            <p className="text-sm text-text-muted mt-1">Magnum Innovations Admin</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onLogout}
              className="px-4 py-2 border border-border rounded-lg text-sm text-text-secondary hover:bg-bg/60 transition-colors"
            >
              Logout
            </button>
            <button
              onClick={openNew}
              className="bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-hover transition-colors"
            >
              + Add Product
            </button>
          </div>
        </div>

        {/* Edit / New form */}
        {editing && (
          <div className="bg-surface border border-border rounded-xl p-6 mb-8">
            <h2 className="text-xl font-display font-bold mb-5">
              {editing.id ? 'Edit Product' : 'New Product'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Images */}
              <div>
                <label className="block text-sm text-text-secondary mb-2">Photos</label>
                <ImageUploader
                  images={editing.images}
                  onChange={(imgs) => setEditing((prev) => prev ? { ...prev, images: imgs } : prev)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Name</label>
                  <input
                    required
                    name="name"
                    defaultValue={editing.name}
                    className="w-full bg-bg border border-border rounded-lg p-2.5 text-text-primary focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Slug</label>
                  <input
                    required
                    name="slug"
                    defaultValue={editing.slug}
                    className="w-full bg-bg border border-border rounded-lg p-2.5 text-text-primary focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Category</label>
                  <select
                    name="categorySlug"
                    defaultValue={editing.categorySlug ?? 'egg-incubators'}
                    className="w-full bg-bg border border-border rounded-lg p-2.5 text-text-primary focus:outline-none focus:border-primary"
                  >
                    <option value="egg-incubators">Egg Incubators</option>
                    <option value="food-dehydrators">Food Dehydrators</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-text-secondary mb-1">
                      Selling Price (₹)
                    </label>
                    <input
                      required
                      type="number"
                      name="price"
                      min={0}
                      defaultValue={editing.price}
                      className="w-full bg-bg border border-border rounded-lg p-2.5 text-text-primary focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-text-secondary mb-1">
                      Original / MRP (₹)
                    </label>
                    <input
                      type="number"
                      name="compareAtPrice"
                      min={0}
                      defaultValue={editing.compareAtPrice}
                      placeholder="Optional"
                      className="w-full bg-bg border border-border rounded-lg p-2.5 text-text-primary focus:outline-none focus:border-primary placeholder:text-text-muted"
                    />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-text-secondary mb-1">Short Description</label>
                  <textarea
                    required
                    name="shortDescription"
                    defaultValue={editing.shortDescription}
                    className="w-full bg-bg border border-border rounded-lg p-2.5 text-text-primary focus:outline-none focus:border-primary h-20 resize-none"
                  />
                </div>
                <div className="flex gap-6 md:col-span-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="inStock"
                      defaultChecked={editing.inStock !== false}
                      className="accent-primary"
                    />
                    <span className="text-sm text-text-secondary">In Stock</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="isFeatured"
                      defaultChecked={editing.isFeatured}
                      className="accent-primary"
                    />
                    <span className="text-sm text-text-secondary">Featured</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={close}
                  className="px-4 py-2 border border-border rounded-lg text-text-secondary hover:bg-bg/60 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveMutation.isPending}
                  className="px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary-hover transition-colors disabled:opacity-50"
                >
                  {saveMutation.isPending ? 'Saving…' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Product table */}
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          {isLoading ? (
            <div className="p-12 text-center text-text-muted">Loading products…</div>
          ) : products.length === 0 ? (
            <div className="p-12 text-center text-text-muted">No products found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th className="p-4 text-sm font-medium text-text-muted">Product</th>
                    <th className="p-4 text-sm font-medium text-text-muted">Category</th>
                    <th className="p-4 text-sm font-medium text-text-muted">Price</th>
                    <th className="p-4 text-sm font-medium text-text-muted">Status</th>
                    <th className="p-4 text-sm font-medium text-text-muted text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-border last:border-0 hover:bg-bg/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          {product.images[0] && (
                            <img
                              src={product.images[0]}
                              alt=""
                              className="w-10 h-10 object-cover rounded-lg border border-border flex-shrink-0"
                              loading="lazy"
                            />
                          )}
                          <div>
                            <div className="font-semibold text-text-primary">{product.name}</div>
                            <div className="text-xs text-text-muted mt-0.5">{product.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-sm text-text-secondary">{product.categorySlug}</td>
                      <td className="p-4">
                        <div className="text-sm font-medium text-primary">{formatPrice(product.price)}</div>
                        {product.compareAtPrice && (
                          <div className="text-xs text-text-muted line-through">{formatPrice(product.compareAtPrice)}</div>
                        )}
                      </td>
                      <td className="p-4">
                        {product.inStock ? (
                          <span className="inline-flex items-center text-xs font-medium text-accent-emerald bg-accent-emerald/10 px-2.5 py-1 rounded-full">
                            In Stock
                          </span>
                        ) : (
                          <span className="inline-flex items-center text-xs font-medium text-accent-orange bg-accent-orange/10 px-2.5 py-1 rounded-full">
                            Out of Stock
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => openEdit(product)}
                          className="text-sm text-text-secondary hover:text-primary transition-colors mr-4"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete "${product.name}"?`)) deleteMutation.mutate(product.id)
                          }}
                          className="text-sm text-accent-orange hover:text-red-500 transition-colors"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
