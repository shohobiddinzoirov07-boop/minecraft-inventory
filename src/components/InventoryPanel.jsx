import ItemSlot from './ItemSlot'
import CraftingGrid from './CraftingGrid'
import { itemById } from '../data/items'

function SlotGrid({ slots, startIndex, selectedSlot, ...props }) {
  return (
    <div className="slot-grid">
      {slots.map((slot, index) => (
        <ItemSlot
          key={startIndex + index}
          slot={slot}
          index={startIndex + index}
          selected={selectedSlot === startIndex + index}
          {...props}
        />
      ))}
    </div>
  )
}

export default function InventoryPanel({ inventory, selectedSlot, craftingSlots, onSlotClick, onSlotDoubleClick, onContextMenu, onIncrement, onDecrement, onDragStart, onDrop, onCraftingSlotClick, onReset }) {
  const selectedItem = selectedSlot !== null ? inventory[selectedSlot] : null
  const selectedData = selectedItem ? itemById[selectedItem.itemId] : null

  return (
    <section className="inventory-panel panel-surface">
      <div className="inventory-header">
        <div>
          <p className="eyebrow">Survival loadout</p>
          <h2>Inventory</h2>
        </div>
        <button className="reset-button" type="button" onClick={onReset}>↻ Reset</button>
      </div>
      <CraftingGrid craftingSlots={craftingSlots} onSlotClick={onCraftingSlotClick} />
      <div className="inventory-divider"><span>Main inventory</span><span>36 slots</span></div>
      <SlotGrid
        slots={inventory.slice(0, 27)}
        startIndex={0}
        selectedSlot={selectedSlot}
        draggable
        onClick={onSlotClick}
        onDoubleClick={onSlotDoubleClick}
        onContextMenu={onContextMenu}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
        onDragStart={onDragStart}
        onDrop={onDrop}
      />
      <div className="hotbar-divider"><span>Hotbar</span></div>
      <SlotGrid
        slots={inventory.slice(27, 36)}
        startIndex={27}
        selectedSlot={selectedSlot}
        draggable
        onClick={onSlotClick}
        onDoubleClick={onSlotDoubleClick}
        onContextMenu={onContextMenu}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
        onDragStart={onDragStart}
        onDrop={onDrop}
      />
      <div className={`selection-card ${selectedData ? 'has-selection' : ''}`}>
        {selectedData ? (
          <>
            <div className="selection-icon"><img src={selectedData.texture} alt="" draggable="false" /></div>
            <div className="selection-details"><strong>{selectedData.name}</strong><span>{selectedData.description}</span></div>
            <div className="quantity-controls">
              <button type="button" onClick={() => onDecrement(selectedSlot)} aria-label="Decrease quantity">−</button>
              <b>{selectedItem.quantity}</b>
              <button type="button" onClick={() => onIncrement(selectedSlot)} aria-label="Increase quantity">+</button>
            </div>
          </>
        ) : <span>Select a slot to inspect and adjust its stack</span>}
      </div>
      <p className="inventory-help"><span>i</span> Tip: click two slots to swap items · right-click to remove one</p>
    </section>
  )
}
