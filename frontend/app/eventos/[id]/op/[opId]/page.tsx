import type { Metadata } from 'next'
import { Suspense } from 'react'
import OrderDetailView from '../../../order-detail-view'

export const metadata: Metadata = {
  title: 'Orden de pauta | Radiopolis Eventos',
  description: 'Detalle operativo de una orden de pauta.',
}

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string; opId: string }>
}) {
  return (
    <Suspense fallback={
      <main className="op-order-page" lang="es">
        <div className="op-order-content">
          <p role="status">Cargando orden de pauta…</p>
        </div>
      </main>
    }>
      <OrderDetailContent params={params} />
    </Suspense>
  )
}

async function OrderDetailContent({
  params,
}: {
  params: Promise<{ id: string; opId: string }>
}) {
  const { id, opId } = await params

  return <OrderDetailView eventId={id} opId={opId} />
}
