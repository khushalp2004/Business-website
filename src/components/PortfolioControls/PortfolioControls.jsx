import './PortfolioControls.css'

function PortfolioControls({
  categories,
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange
}) {
  return (
    <div className="portfolio-controls" aria-label="Portfolio filters">
      <div className="portfolio-search">
        <label htmlFor="portfolio-search" className="sr-only">
          Search projects
        </label>
        <input
          id="portfolio-search"
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search projects..."
        />
      </div>
      <div className="portfolio-filters" role="tablist" aria-label="Filter projects by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`portfolio-filter-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}

export default PortfolioControls
