import { itemById } from '../data/items'

export default function ItemSlot({ slot, index, selected = false, compact = false, draggable = false, onClick, onDoubleClick, onContextMenu, onDragStart, onDragOver, onDrop, onIncrement, onDecrement }) {
  const item = slot ? itemById[slot.itemId] : null

  const handleContextMenu = (event) => {
    event.preventDefault()
    onContextMenu?.(index)
  }

  return (
    <div
      className={`item-slot ${item ? `has-item tone-${item.tone}` : ''} ${selected ? 'is-selected' : ''} ${compact ? 'is-compact' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={item ? `${item.name}, quantity ${slot.quantity}` : 'Empty inventory slot'}
      draggable={Boolean(item && draggable)}
      onClick={() => onClick?.(index)}
      onDoubleClick={() => onDoubleClick?.(index)}
      onContextMenu={handleContextMenu}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') onClick?.(index)
      }}
      onDragStart={(event) => onDragStart?.(event, index)}
      onDragOver={(event) => {
        event.preventDefault()
        onDragOver?.(event, index)
      }}
      onDrop={(event) => {
        event.preventDefault()
        onDrop?.(event, index)
      }}
    >
      {item && (
        <>
          <img className="item-art" src={item.texture} alt="" draggable="false" />
          <span className="item-quantity">{slot.quantity}</span>
          {!compact && onIncrement && (
            <span className="slot-actions" onClick={(event) => event.stopPropagation()}>
              <button type="button" onClick={() => onIncrement(index)} aria-label={`Increase ${item.name}`}>+</button>
              <button type="button" onClick={() => onDecrement(index)} aria-label={`Decrease ${item.name}`}>−</button>
            </span>
          )}
        </>
      )}
    </div>
  )
}
