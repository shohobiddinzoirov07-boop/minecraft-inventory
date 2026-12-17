import { useEffect, useMemo, useState } from 'react'
import CategorySidebar from './components/CategorySidebar'
import InventoryPanel from './components/InventoryPanel'
import ItemCatalog from './components/ItemCatalog'
import SearchBar from './components/SearchBar'
import { categories, itemById, items, makeStarterInventory } from './data/items'

const STORAGE_KEY = 'minecraft-creative-inventory-v1'
const PAGE_SIZE = 12

function readSavedInventory() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return makeStarterInventory()
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) && parsed.length === 36 ? parsed : makeStarterInventory()
  } catch {
    return makeStarterInventory()
  }
}

function createEmptySlots(count) {
  return Array.from({ length: count }, () => null)
}

export default function App() {
  const [inventory, setInventory] = useState(readSavedInventory)
  const [craftingSlots, setCraftingSlots] = useState(() => createEmptySlots(9))
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(inventory))
  }, [inventory])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 1800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const filteredItems = useMemo(() => items.filter((item) => {
    const categoryMatch = activeCategory === 'all' || item.category === activeCategory
    const searchMatch = item.name.toLowerCase().includes(search.toLowerCase().trim())
    return categoryMatch && searchMatch
  }), [activeCategory, search])

  const pageCount = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE))
  const visibleItems = filteredItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const filledSlots = inventory.filter(Boolean).length
  const totalItems = inventory.reduce((total, slot) => total + (slot?.quantity || 0), 0)

  const updateSlot = (index, nextSlot) => {
    setInventory((current) => current.map((slot, slotIndex) => slotIndex === index ? nextSlot : slot))
  }

  const addItem = (item) => {
    const canAdd = inventory.some((slot) => slot?.itemId === item.id && slot.quantity < 64) || inventory.some((slot) => !slot)
    if (!canAdd) {
      setToast('Inventory is full')
      return
    }
    setInventory((current) => {
      const next = [...current]
      const existingIndex = next.findIndex((slot) => slot?.itemId === item.id && slot.quantity < 64)
      const emptyIndex = next.findIndex((slot) => !slot)
      if (existingIndex !== -1) {
        next[existingIndex] = { ...next[existingIndex], quantity: next[existingIndex].quantity + 1 }
        setSelectedSlot(existingIndex)
        return next
      }
      if (emptyIndex !== -1) {
        next[emptyIndex] = { itemId: item.id, quantity: 1 }
        setSelectedSlot(emptyIndex)
        return next
      }
      return current
    })
    setToast(`${item.name} added`)
  }

  const increment = (index) => {
    setInventory((current) => current.map((slot, slotIndex) => {
      if (slotIndex !== index || !slot || slot.quantity >= 64) return slot
      return { ...slot, quantity: slot.quantity + 1 }
    }))
    setSelectedSlot(index)
  }

  const decrement = (index) => {
    setInventory((current) => current.map((slot, slotIndex) => {
      if (slotIndex !== index || !slot) return slot
      return slot.quantity > 1 ? { ...slot, quantity: slot.quantity - 1 } : null
    }))
    setSelectedSlot(index)
  }

  const removeSlot = (index) => {
    updateSlot(index, null)
    if (selectedSlot === index) setSelectedSlot(null)
  }

  const selectOrMoveSlot = (index) => {
    if (selectedSlot === null) {
      if (inventory[index]) setSelectedSlot(index)
      return
    }
    if (selectedSlot === index) {
      setSelectedSlot(null)
      return
    }
    setInventory((current) => {
      const next = [...current]
      const source = next[selectedSlot]
      const target = next[index]
      if (!source) return current
      if (target?.itemId === source.itemId && target.quantity < 64) {
        const space = 64 - target.quantity
        const moved = Math.min(space, source.quantity)
        next[index] = { ...target, quantity: target.quantity + moved }
        next[selectedSlot] = source.quantity > moved ? { ...source, quantity: source.quantity - moved } : null
      } else {
        next[index] = source
        next[selectedSlot] = target
      }
      return next
    })
    setSelectedSlot(null)
  }

  const dragStart = (event, index) => {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', String(index))
    setSelectedSlot(index)
  }

  const dropOnSlot = (event, targetIndex) => {
    const sourceIndex = Number(event.dataTransfer.getData('text/plain'))
    if (Number.isNaN(sourceIndex) || sourceIndex === targetIndex) return
    setInventory((current) => {
      const next = [...current]
      const source = next[sourceIndex]
      const target = next[targetIndex]
      if (!source) return current
      if (target?.itemId === source.itemId && target.quantity < 64) {
        const moved = Math.min(64 - target.quantity, source.quantity)
        next[targetIndex] = { ...target, quantity: target.quantity + moved }
        next[sourceIndex] = source.quantity > moved ? { ...source, quantity: source.quantity - moved } : null
      } else {
        next[targetIndex] = source
        next[sourceIndex] = target
      }
      return next
    })
    setSelectedSlot(null)
  }

  const moveToCraftingSlot = (index) => {
    if (selectedSlot === null || !inventory[selectedSlot]) return
    setCraftingSlots((current) => current.map((slot, slotIndex) => slotIndex === index ? inventory[selectedSlot] : slot))
    decrement(selectedSlot)
  }

  const resetInventory = () => {
    setInventory(makeStarterInventory())
    setCraftingSlots(createEmptySlots(9))
    setSelectedSlot(null)
    setToast('Inventory reset')
  }

  const handleCategory = (category) => {
    setActiveCategory(category)
    setPage(1)
  }

  const handleSearch = (value) => {
    setSearch(value)
    setPage(1)
  }

  return (
    <main className="app-shell">
      <div className="top-ornament" aria-hidden="true"><span /><span /><span /></div>
      <header className="app-header">
        <div className="brand-lockup">
          <div className="brand-pixel" aria-hidden="true"><img src="/textures/blocks/crafting-table.png" alt="" draggable="false" /></div>
          <div><p className="brand-kicker">Survival mode</p><h1>Creative Inventory</h1></div>
        </div>
        <div className="header-status"><span className="status-dot" /> Saved locally <span className="separator">|</span> {filledSlots}/36 slots used</div>
      </header>
      <div className="toolbar"><SearchBar value={search} onChange={handleSearch} /><div className="toolbar-stats"><span><strong>{totalItems}</strong> items</span><span className="toolbar-divider" /><span>Max stack <strong>64</strong></span></div></div>
      <div className="main-grid">
        <div className="catalog-side">
          <CategorySidebar categories={categories} activeCategory={activeCategory} onSelect={handleCategory} />
          <ItemCatalog items={visibleItems} page={page} pageCount={pageCount} onPageChange={setPage} onAdd={addItem} />
        </div>
        <InventoryPanel
          inventory={inventory}
          selectedSlot={selectedSlot}
          craftingSlots={craftingSlots}
          onSlotClick={selectOrMoveSlot}
          onSlotDoubleClick={(index) => increment(index)}
          onContextMenu={(index) => decrement(index)}
          onIncrement={increment}
          onDecrement={decrement}
          onDragStart={dragStart}
          onDrop={dropOnSlot}
          onCraftingSlotClick={moveToCraftingSlot}
          onReset={resetInventory}
        />
      </div>
      <footer className="app-footer"><span>CREATIVE INVENTORY</span><span>Built for the overworld · click, drag, stack</span><span>v1.0.0</span></footer>
      {toast && <div className="toast" role="status"><span>✦</span>{toast}</div>}
    </main>
  )
}
