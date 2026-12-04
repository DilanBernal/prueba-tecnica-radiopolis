import Link from 'next/link'
import type { ReactNode } from 'react'
import './events.css'

type IconName = 'calendar' | 'file' | 'map-pin' | 'radio' | 'users'

const iconPaths: Record<IconName, ReactNode> = {
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h8" />
    </>
  ),
  'map-pin': (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  radio: (
    <>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="m7 8 10-5M7 13h.01M11 13h.01M15 13h.01M7 17h10" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
}

function Icon({ name, size = 17 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  )
}

const radioPlacements = [
  { station: 'Emisora A FM', program: 'Musical', format: 'Promo', duration: '—', quantity: '60' },
  { station: 'Emisora B FM', program: 'Musical', format: 'Promo', duration: '—', quantity: '60' },
  { station: 'Emisora A FM', program: 'Programa de la mañana', format: 'Mención', duration: '20 s', quantity: '20' },
  { station: 'Emisora B FM', program: 'Musical', format: 'Cuña', duration: '30 s', quantity: '40' },
]

const digitalPlacements = [
  { station: 'Redes sociales', format: 'Reel', quantity: '2' },
  { station: 'Transmisiones', format: 'En vivo en exteriores', quantity: '1' },
  { station: 'BTL', format: 'Evento BTL', quantity: '1' },
]

const areas = [
  { nombre: 'Comercial', estado: 'listo' },
  { nombre: 'Pauta', estado: 'en_preparacion' },
  { nombre: 'BTL', estado: 'en_preparacion' },
  { nombre: 'Técnica', estado: 'en_preparacion' },
  { nombre: 'Radio', estado: 'notificado' },
  { nombre: 'Digital', estado: 'listo' },
] as const

const areaStatusLabels = {
  listo: 'Listo',
  en_preparacion: 'En preparación',
  notificado: 'Notificado',
} as const

const orders = [
  { id: 'OP-2026-0042', client: 'Aurora Cosmética S.A.S.', version: 'v2' },
  { id: 'OP-2026-0051', client: 'Grupo Andino', version: 'v1' },
] as const

function PlacementRows({
  placements,
  includeProgram,
}: {
  placements: typeof radioPlacements | typeof digitalPlacements
  includeProgram?: boolean
}) {
  return (
    <div className="detail-placement-list">
      {placements.map((placement) => (
        <div className="detail-placement" key={`${placement.station}-${placement.format}`}>
          <div className="detail-placement-name">
            <strong>{placement.format}</strong>
            <span>
              {placement.station}
              {includeProgram && 'program' in placement ? ` · ${placement.program}` : ''}
            </span>
          </div>
          <span className="detail-duration">
            {'duration' in placement ? placement.duration : '—'}
          </span>
          <span className="detail-quantity">
            <strong>{placement.quantity}</strong>
          </span>
        </div>
      ))}
    </div>
  )
}

export default function EventDetailView({ eventId }: { eventId: string }) {
  return (
    <main className="events-page" lang="es">
      <header className="events-header">
        <Link className="events-brand" href="/eventos">Radiopolis Eventos</Link>
        <nav className="topbar-nav" aria-label="Navegación principal">
          <Link href="/eventos">Eventos</Link>
          <Link href="/mi-area/tecnica">Mi área</Link>
          <Link href="/registrar-op">Registrar OP</Link>
        </nav>
        <div className="events-user">
          <span>Orden No. OP90001</span>
          <span className="events-avatar" aria-hidden="true">RP</span>
        </div>
      </header>

      <div className="events-content detail-content">
        <nav className="detail-breadcrumb" aria-label="Ruta de navegación">
          <Link href="/eventos">Eventos</Link>
          <span aria-hidden="true">/</span>
          <span>Detalle del evento</span>
        </nav>

        <section className="detail-hero" aria-labelledby="event-title">
          <div className="detail-hero-copy">
            <span className="detail-status"><span />Propuesta legalizada</span>
            <h1 id="event-title">Festival Gastronómico de Ejemplo</h1>
            <p className="detail-client">Bebidas Ficticias del Valle SAS</p>
            <div className="detail-hero-meta">
              <span><Icon name="map-pin" />Parque Central de Ejemplo, Bogotá</span>
              <span><Icon name="calendar" />12 al 14 de marzo de 2027</span>
            </div>
          </div>
          <div className="detail-date-ribbon" aria-label="Fechas del evento: 12 al 14 de marzo de 2027">
            <span className="date-ribbon-label">Fechas del evento</span>
            <div className="date-ribbon-days">
              <span><strong>12</strong><small>MAR</small></span>
              <span className="date-ribbon-connector" aria-hidden="true" />
              <span><strong>13</strong><small>MAR</small></span>
              <span className="date-ribbon-connector" aria-hidden="true" />
              <span><strong>14</strong><small>MAR</small></span>
            </div>
            <span className="date-ribbon-year">2027</span>
          </div>
        </section>

        <section className="detail-order-strip" aria-label="Datos de la orden">
          <div className="detail-order-cell">
            <span>Cliente</span>
            <strong>Bebidas Ficticias del Valle SAS</strong>
          </div>
          <div className="detail-order-cell">
            <span>Agencia</span>
            <strong>Agencia Ejemplo de Medios SAS</strong>
          </div>
          <div className="detail-order-cell">
            <span>Orden del cliente</span>
            <strong>55001-1</strong>
          </div>
          <div className="detail-order-cell">
            <span>Periodo de pauta</span>
            <strong>1 al 14 de marzo de 2027</strong>
          </div>
        </section>

        <div className="detail-grid">
          <section className="detail-section detail-program" aria-labelledby="program-title">
            <div className="detail-section-heading">
              <div>
                <span className="detail-section-kicker">Lo contratado</span>
                <h2 id="program-title">Programación de la orden</h2>
              </div>
              <span className="detail-count">7 registros</span>
            </div>

            <div className="detail-program-group">
              <div className="detail-group-heading">
                <span className="detail-group-icon radio"><Icon name="radio" /></span>
                <div><h3>Radio</h3><span>Emisoras y espacios al aire</span></div>
                <strong>4</strong>
              </div>
              <div className="detail-column-labels" aria-hidden="true">
                <span>Formato y ubicación</span><span>Duración</span><span>Cantidad</span>
              </div>
              <PlacementRows placements={radioPlacements} includeProgram />
            </div>

            <div className="detail-program-group">
              <div className="detail-group-heading">
                <span className="detail-group-icon digital"><Icon name="users" /></span>
                <div><h3>Marca digital</h3><span>Redes, transmisiones y BTL</span></div>
                <strong>3</strong>
              </div>
              <div className="detail-column-labels" aria-hidden="true">
                <span>Formato y ubicación</span><span></span><span>Cantidad</span>
              </div>
              <PlacementRows placements={digitalPlacements} />
            </div>
            <p className="detail-source-note">
              <Icon name="file" size={14} />
              Información transcrita de la OP90001. Los valores comerciales no se muestran aquí.
            </p>
          </section>

          <aside className="detail-aside">
            <section className="detail-section detail-areas" aria-labelledby="areas-title">
              <div className="detail-section-heading">
                <div>
                  <span className="detail-section-kicker">Seguimiento</span>
                  <h2 id="areas-title">Preparación por área</h2>
                </div>
              </div>
              <p className="detail-empty-copy">
                Estado de referencia para cada área.
              </p>
              <ul className="detail-area-list">
                {areas.map((area) => (
                  <li key={area.nombre}>
                    <span className={`detail-area-mark is-${area.estado}`} aria-hidden="true" />
                    <span>{area.nombre}</span>
                    <small>{areaStatusLabels[area.estado]}</small>
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-section detail-orders" aria-labelledby="orders-title">
              <div className="detail-section-heading">
                <div>
                  <span className="detail-section-kicker">Documentos</span>
                  <h2 id="orders-title">Órdenes de pauta</h2>
                </div>
              </div>
              <ul className="detail-op-list">
                {orders.map((order) => (
                  <li key={order.id}>
                    <Link className="detail-op-link" href={`/eventos/${eventId}/op/${order.id}`}>
                      {order.id}
                    </Link>
                    <span>{order.client}</span>
                    <small>{order.version} · Activa</small>
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-section detail-responsible" aria-labelledby="responsible-title">
              <div className="detail-section-heading">
                <div>
                  <span className="detail-section-kicker">Responsables</span>
                  <h2 id="responsible-title">Asignación de la OP</h2>
                </div>
              </div>
              <div className="detail-person-row">
                <span className="detail-person-avatar">EC</span>
                <div><strong>Ejecutivo Comercial 1</strong><span>Asignado a</span></div>
              </div>
              <div className="detail-person-row">
                <span className="detail-person-avatar muted">AP</span>
                <div><strong>Analista de Pauta</strong><span>Elaborado por</span></div>
              </div>
            </section>
          </aside>
        </div>

        <section className="detail-section detail-history" aria-labelledby="history-title">
          <div className="detail-section-heading">
            <div>
              <span className="detail-section-kicker">Trazabilidad</span>
              <h2 id="history-title">Novedades de la orden</h2>
            </div>
            <span className="detail-history-source">Según observaciones de la OP</span>
          </div>
          <ol className="detail-history-list">
            <li>
              <span className="detail-history-date">08 <small>MAR</small></span>
              <span className="detail-history-line" aria-hidden="true" />
              <div><strong>Ajuste de productos</strong><p>Solicitado por la agencia.</p></div>
            </li>
            <li>
              <span className="detail-history-date">10 <small>MAR</small></span>
              <span className="detail-history-line" aria-hidden="true" />
              <div><strong>Propuesta PW90001 legalizada</strong><p>Aprobada por el cliente para facturación.</p></div>
            </li>
          </ol>
        </section>

        <footer className="detail-footer">
          <span>Radiopolis Eventos</span>
          <span>Datos ficticios de prueba</span>
        </footer>
      </div>
    </main>
  )
}
