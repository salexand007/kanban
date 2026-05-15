import '../styles/globals.css'

export const metadata = {
  title: 'Kanban MVP',
  description: 'Single-board Kanban MVP'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-8">{children}</div>
      </body>
    </html>
  )
}
