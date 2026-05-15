"use client"

import { useState } from 'react'
import Card from './Card'
import { useDroppable } from '@dnd-kit/core'

const generateId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`

export default function Column({ column, onRename, onAddCard, onDeleteCard }: any) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(column.name)
  const [newTitle, setNewTitle] = useState('')
  const {isOver, setNodeRef} = useDroppable({id: `col-${column.id}`})

  const submitAdd = () => {
    if (!newTitle.trim()) return
    onAddCard({ id: generateId(), title: newTitle.trim(), details: '' })
    setNewTitle('')
  }

  return (
    <div ref={setNodeRef} className={`min-w-[280px] bg-white rounded shadow p-4 ${isOver ? 'ring-2 ring-accent' : ''}`}>
      <div className="mb-3 flex items-center justify-between">
        {editing ? (
          <input
            className="border px-2 py-1 rounded w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => {
              setEditing(false)
              onRename(title)
            }}
          />
        ) : (
          <h2 className="font-semibold text-[#032147] text-lg" onDoubleClick={() => setEditing(true)}>{title}</h2>
        )}
      </div>

      <div className="mb-3">
        <input
          className="w-full border rounded px-2 py-1 text-sm"
          placeholder="Add card title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submitAdd()}
        />
        <button className="mt-2 w-full bg-[#209dd7] text-white py-1 rounded text-sm" onClick={submitAdd}>Add</button>
      </div>

      <div className="space-y-2">
        {column.cards.map((c: any) => (
          <Card key={c.id} card={c} onDelete={() => onDeleteCard(c.id)} />
        ))}
      </div>
    </div>
  )
}
