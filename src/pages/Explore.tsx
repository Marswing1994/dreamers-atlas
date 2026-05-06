import 'bootstrap/dist/css/bootstrap.min.css'
import '../App.css'
import destinations from '../data/destinations'
import DestinationCard from '../components/DestinationCard'
import FilterBar from '../components/FilterBar'
import { useState, useEffect } from 'react'
import Masonry from 'react-masonry-css'
import useFavorites from '../hooks/useFavorites'

const breakpointColumns = {
  default: 3,
  1100: 2,
  768: 2,
  500: 1
}

function Explore() {
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  useEffect(() => {
    document.title = "Explore — The Dreamer's Atlas"
  }, [])

  const { toggleFavorite, isFavorited } = useFavorites()

  const handleTagClick = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = searchTerm === '' || (
      dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    )

    const matchesTags = selectedTags.length === 0 ||
      selectedTags.some(tag => dest.tags.includes(tag))

    return matchesSearch && matchesTags
  })                                       

  return (
    <div className="container py-5">
      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search dreamy destinations..."
        value={searchTerm}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
      />
      <FilterBar
        selectedTags={selectedTags}
        onTagClick={handleTagClick}
      />

      {filteredDestinations.length === 0 ? (
        <p className="text-center text-muted mt-5">
          No destinations found. Try a different search or filter.
        </p>
      ) : (
        <Masonry
          key={`${searchTerm}-${selectedTags.join(',')}`}
          breakpointCols={breakpointColumns}
          className="masonry-grid"
          columnClassName="masonry-column"
        >
          {filteredDestinations.map((dest, index) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              isFavorited={isFavorited(dest.id)}
              onToggleFavorite={toggleFavorite}
              index={index}
            />
          ))}
        </Masonry>
      )}                                      {/* ← closing the ternary */}
    </div>
  )
}

export default Explore