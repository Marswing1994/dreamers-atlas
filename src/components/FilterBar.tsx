import { useState } from 'react'

interface FilterTag {
  label: string
  value: string
}

interface FilterBarProps {
  selectedTags: string[]
  onTagClick: (tag: string) => void
}

const FILTER_TAGS: FilterTag[] = [
  { label: '🏰 Castle', value: 'castle' },
  { label: '🏔️ Mountain', value: 'mountain' },
  { label: '🌊 Lake', value: 'lake' },
  { label: '🌿 Forest', value: 'forest' },
  { label: '🏛️ Ancient', value: 'ancient' },
  { label: '✨ Magical', value: 'magical' },
  { label: '🌸 Floral', value: 'floral' },
  { label: '🏝️ Island', value: 'island' },
  { label: '❄️ Snow', value: 'snow' },
  { label: '🌅 Scenic', value: 'scenic' },
  { label: '🎨 Colorful', value: 'colorful' },
  { label: '🕌 Historic', value: 'historic' },
  { label: '🌺 Nature', value: 'nature' },
  { label: '🗺️ Adventure', value: 'adventure' },
  { label: '🌙 Otherworldly', value: 'otherworldly' },
  { label: '🛶 Waterfall', value: 'waterfall' },
  { label: '🏖️ Coastal', value: 'coastal' },
  { label: '🍷 Vineyard', value: 'vineyard' },
]

function FilterBar({ selectedTags, onTagClick }: FilterBarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const activeCount = selectedTags.length

  return (
    <div className="filter-bar-wrapper">
      <button
        className="filter-mobile-toggle"
        onClick={() => setIsOpen(o => !o)}
        aria-expanded={isOpen}
      >
        <i className="bi bi-funnel" />
        Filters
        {activeCount > 0 && (
          <span className="filter-active-badge">{activeCount}</span>
        )}
        <i className={`bi bi-chevron-${isOpen ? 'up' : 'down'}`} />
      </button>

      <div className={`filter-bar ${isOpen ? 'filter-bar--open' : ''}`}>
        {FILTER_TAGS.map(tag => (
          <button
            key={tag.value}
            onClick={() => onTagClick(tag.value)}
            className={`filter-pill ${selectedTags.includes(tag.value) ? 'active' : ''}`}
          >
            {tag.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default FilterBar
