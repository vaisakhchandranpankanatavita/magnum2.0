import type { Category, CategorySlug } from '@/types'

interface PriceRange { min: number; max: number }

interface ProductFilterProps {
  categories: Category[]
  selectedCategory?: CategorySlug
  absolutePriceRange: PriceRange
  selectedPriceRange: PriceRange
  onCategoryChange: (slug?: CategorySlug) => void
  onPriceRangeChange: (range: PriceRange) => void
  onClearFilters: () => void
}

export function ProductFilter({
  categories,
  selectedCategory,
  absolutePriceRange,
  selectedPriceRange,
  onCategoryChange,
  onPriceRangeChange,
  onClearFilters,
}: ProductFilterProps) {
  const hasFilters = !!selectedCategory ||
    selectedPriceRange.min > absolutePriceRange.min ||
    selectedPriceRange.max < absolutePriceRange.max

  return (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-semibold text-neutral-800 mb-3 text-sm uppercase tracking-wide">Category</h3>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => onCategoryChange(undefined)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm min-h-[2.75rem] flex items-center transition-colors ${
                !selectedCategory
                  ? 'bg-brand-50 text-brand-700 font-medium'
                  : 'text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              All Products
            </button>
          </li>
          {categories.map(cat => (
            <li key={cat.id}>
              <button
                onClick={() => onCategoryChange(cat.slug)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm min-h-[2.75rem] flex items-center transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-brand-50 text-brand-700 font-medium'
                    : 'text-neutral-700 hover:bg-neutral-50'
                }`}
              >
                {cat.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price range */}
      <div>
        <h3 className="font-semibold text-neutral-800 mb-3 text-sm uppercase tracking-wide">Price Range</h3>
        <div className="space-y-3">
          <input
            type="range"
            min={absolutePriceRange.min}
            max={absolutePriceRange.max}
            step={500}
            value={selectedPriceRange.max}
            onChange={e => onPriceRangeChange({ ...selectedPriceRange, max: Number(e.target.value) })}
            className="w-full accent-brand-600"
          />
          <div className="flex items-center justify-between text-sm text-neutral-600">
            <span>₹{absolutePriceRange.min.toLocaleString('en-IN')}</span>
            <span className="font-medium text-brand-700">up to ₹{selectedPriceRange.max.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      {/* Clear */}
      {hasFilters && (
        <button
          onClick={onClearFilters}
          className="text-sm text-brand-600 hover:underline font-medium min-h-[2.75rem] flex items-center"
        >
          Clear all filters
        </button>
      )}
    </div>
  )
}
