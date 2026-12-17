import ItemSlot from './ItemSlot'

export default function ItemCatalog({ items, page, pageCount, onPageChange, onAdd }) {
  return (
    <section className="catalog panel-surface">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Creative menu</p>
          <h2>Item catalog</h2>
        </div>
        <span className="item-count">{items.length} items</span>
      </div>
      <div className="catalog-grid">
        {items.length ? items.map((item) => (
          <button key={item.id} className="catalog-item" type="button" onClick={() => onAdd(item)} title={`Add ${item.name}`}>
            <ItemSlot slot={{ itemId: item.id, quantity: 1 }} compact />
            <span className="catalog-item-name">{item.name}</span>
            <span className="catalog-add">+1</span>
          </button>
        )) : <div className="empty-catalog">No items found in this category.</div>}
      </div>
      <div className="pagination" aria-label="Item catalog pages">
        <button type="button" className="page-arrow" onClick={() => onPageChange(page - 1)} disabled={page === 1} aria-label="Previous page">‹</button>
        <div className="page-numbers">
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
            <button type="button" key={pageNumber} className={pageNumber === page ? 'is-current' : ''} onClick={() => onPageChange(pageNumber)}>{pageNumber}</button>
          ))}
        </div>
        <button type="button" className="page-arrow" onClick={() => onPageChange(page + 1)} disabled={page === pageCount} aria-label="Next page">›</button>
      </div>
    </section>
  )
}
