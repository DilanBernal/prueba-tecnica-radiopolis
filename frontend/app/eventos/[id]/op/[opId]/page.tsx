import type { Metadata } from 'next'
import OrderDetailView from '../../../order-detail-view'

export const metadata: Metadata = {
  title: 'Orden de pauta | Radiopolis Eventos',
  description: 'Detalle operativo de una orden de pauta.',
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string; opId: string }>
}) {
  const { id, opId } = await params

  return <OrderDetailView eventId={id} opId={opId} />
}
