export default function SearchBar({ value, onChange }) {
  return (
    <label className="search-bar">
      <span className="search-icon" aria-hidden="true">⌕</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search items..."
        aria-label="Search items"
      />
      {value && <button type="button" className="clear-search" onClick={() => onChange('')} aria-label="Clear search">×</button>}
      <kbd>/</kbd>
    </label>
  )
}
