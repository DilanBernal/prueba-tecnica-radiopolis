import type { Metadata } from 'next'
import OrderDetailView from '../order-detail-view'

export const metadata: Metadata = {
  title: 'OP-2026-0042 · Orden de pauta | Radiopolis Eventos',
  description: 'Detalle operativo de la orden de pauta OP-2026-0042.',
}

export default function OrderDetailPage() {
  return <OrderDetailView eventId="op90001" opId="OP-2026-0042" />
}
