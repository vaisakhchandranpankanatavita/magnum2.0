import type { SortOption } from '@/types'

const options: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
]

interface ProductSortProps {
  value: SortOption
  onChange: (sort: SortOption) => void
}

export function ProductSort({ value, onChange }: ProductSortProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort" className="text-sm text-neutral-600 shrink-0">Sort by</label>
      <select
        id="sort"
        value={value}
        onChange={e => onChange(e.target.value as SortOption)}
        className="text-sm border border-neutral-200 rounded-lg px-3 py-2 bg-white text-neutral-800 min-h-[2.75rem] focus:outline-none focus:ring-2 focus:ring-brand-500"
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  )
}
