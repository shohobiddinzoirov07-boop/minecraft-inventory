export default function CategorySidebar({ categories, activeCategory, onSelect }) {
  return (
    <aside className="category-sidebar panel-surface">
      <div className="sidebar-title">Categories</div>
      <nav aria-label="Item categories">
        {categories.map((category) => (
          <button
            className={`category-button ${activeCategory === category.id ? 'is-active' : ''}`}
            key={category.id}
            type="button"
            onClick={() => onSelect(category.id)}
          >
            <span className="category-glyph" aria-hidden="true"><img src={category.texture} alt="" /></span>
            <span>{category.label}</span>
            {activeCategory === category.id && <span className="category-caret">›</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-tip">
        <span className="tip-icon">✦</span>
        Click an item to add it to your inventory
      </div>
    </aside>
  )
}
