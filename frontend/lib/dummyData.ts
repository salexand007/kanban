export const initialBoard = {
  id: 'board-1',
  columns: [
    { id: 'col-1', name: 'Backlog', cards: [{ id: 'c-1', title: 'Welcome to Kanban', details: 'This is a sample card.' }] },
    { id: 'col-2', name: 'To Do', cards: [{ id: 'c-2', title: 'Setup project', details: '' }] },
    { id: 'col-3', name: 'In Progress', cards: [] },
    { id: 'col-4', name: 'Review', cards: [] },
    { id: 'col-5', name: 'Done', cards: [] }
  ]
}
