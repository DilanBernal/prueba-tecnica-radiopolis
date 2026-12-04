import type { Metadata } from 'next'
import { Suspense } from 'react'
import EventDetailView from '../event-detail-view'

export const metadata: Metadata = {
  title: 'Detalle del evento | Radiopolis Eventos',
  description: 'Información y preparación de un evento.',
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  return (
    <Suspense fallback={
      <main className="events-page" lang="es">
        <div className="events-content">
          <p role="status">Cargando evento…</p>
        </div>
      </main>
    }>
      <EventDetailContent params={params} />
    </Suspense>
  )
}

async function EventDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return <EventDetailView eventId={id} />
}
