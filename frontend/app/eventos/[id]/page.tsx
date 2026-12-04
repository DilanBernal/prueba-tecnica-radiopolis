import type { Metadata } from 'next'
import EventDetailView from '../event-detail-view'

export const metadata: Metadata = {
  title: 'Detalle del evento | Radiopolis Eventos',
  description: 'Información y preparación de un evento.',
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return <EventDetailView eventId={id} />
}
