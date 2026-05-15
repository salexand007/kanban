"use client"

import { useState } from 'react'
import Column from './Column'
import { initialBoard } from '../lib/dummyData'
import { DndContext } from '@dnd-kit/core'

export default function Board() {
  const [board, setBoard] = useState(initialBoard)

  const updateColumn = (id: string, col: any) => {
    setBoard((b: any) => ({ ...b, columns: b.columns.map((c: any) => (c.id === id ? col : c)) }))
  }

  const addCard = (columnId: string, card: any) => {
    setBoard((b: any) => ({
      ...b,
      columns: b.columns.map((c: any) => (c.id === columnId ? { ...c, cards: [card, ...c.cards] } : c))
    }))
  }

  const deleteCard = (columnId: string, cardId: string) => {
    setBoard((b: any) => ({
      ...b,
      columns: b.columns.map((c: any) => (c.id === columnId ? { ...c, cards: c.cards.filter((x: any) => x.id !== cardId) } : c))
    }))
  }

  const moveCardToColumn = (cardId: string, destColumnId: string) => {
    setBoard((b: any) => {
      const sourceColId = b.columns.find((col: any) => col.cards.some((c: any) => c.id === cardId))?.id
      if (!sourceColId) return b
      if (sourceColId === destColumnId) return b
      let cardToMove: any = null
      const newCols = b.columns.map((col: any) => {
        if (col.id === sourceColId) {
          const remaining = col.cards.filter((c: any) => {
            if (c.id === cardId) { cardToMove = c; return false }
            return true
          })
          return { ...col, cards: remaining }
        }
        return col
      }).map((col: any) => (col.id === destColumnId ? { ...col, cards: [cardToMove, ...(col.cards || [])].filter(Boolean) } : col))

      return { ...b, columns: newCols }
    })
  }

  return (
    <DndContext onDragEnd={(event) => {
      const { active, over } = event
      if (!over) return
      const activeId = typeof active.id === 'string' ? active.id.replace('card-','') : null
      const overId = typeof over.id === 'string' ? over.id : null
      if (!activeId || !overId) return

      let destColId = null
      if (overId.startsWith('col-')) destColId = overId.replace('col-','')
      else if (overId.startsWith('card-')) {
        const cardId = overId.replace('card-','')
        destColId = board.columns.find((col: any) => col.cards.some((c: any) => c.id === cardId))?.id
      }
      if (destColId) moveCardToColumn(activeId, destColId)
    }}>
      <div className="flex gap-4 overflow-x-auto">
        {board.columns.map((col: any) => (
          <Column
            key={col.id}
            column={col}
            onRename={(name: string) => updateColumn(col.id, { ...col, name })}
            onAddCard={(card: any) => addCard(col.id, card)}
            onDeleteCard={(cardId: string) => deleteCard(col.id, cardId)}
          />
        ))}
      </div>
    </DndContext>
  )
}
