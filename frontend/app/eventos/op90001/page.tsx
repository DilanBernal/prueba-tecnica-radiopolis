import type { Metadata } from 'next'
import EventDetailView from '../event-detail-view'

export const metadata: Metadata = {
  title: 'Festival Gastronómico de Ejemplo | Radiopolis Eventos',
  description: 'Detalle operativo del Festival Gastronómico de Ejemplo.',
}

export default function EventDetailPage() {
  return <EventDetailView eventId="op90001" />
}
