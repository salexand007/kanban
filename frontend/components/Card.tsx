"use client"

import { useDraggable } from '@dnd-kit/core'

export default function Card({ card, onDelete }: any) {
  const {attributes, listeners, setNodeRef, transform} = useDraggable({id: `card-${card.id}`})
  const style = transform ? {transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`} : undefined

  return (
    <div ref={setNodeRef} style={style} className="bg-gray-50 border rounded p-3">
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1">
          <div className="flex items-center justify-between gap-3">
            <div className="font-medium text-sm text-[#032147]">{card.title}</div>
            <button
              type="button"
              className="text-xs uppercase tracking-wide text-gray-500"
              {...attributes}
              {...listeners}
            >
              drag
            </button>
          </div>
          {card.details ? <div className="text-sm text-gray-600 mt-1">{card.details}</div> : null}
        </div>
        <button type="button" className="text-sm text-red-500" onClick={onDelete}>Delete</button>
      </div>
    </div>
  )
}
