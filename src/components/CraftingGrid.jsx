import ItemSlot from './ItemSlot'

export default function CraftingGrid({ craftingSlots, onSlotClick }) {
  return (
    <div className="crafting-area">
      <div className="subsection-heading"><span>Crafting</span><span className="crafting-label">3 × 3</span></div>
      <div className="crafting-layout">
        <div className="crafting-grid">
          {craftingSlots.map((slot, index) => <ItemSlot key={index} slot={slot} index={index} compact onClick={onSlotClick} />)}
        </div>
        <span className="craft-arrow" aria-hidden="true">›</span>
        <div className="craft-result"><span aria-hidden="true">?</span><small>output</small></div>
      </div>
      <p className="crafting-note">Drag items here to plan a recipe</p>
    </div>
  )
}
