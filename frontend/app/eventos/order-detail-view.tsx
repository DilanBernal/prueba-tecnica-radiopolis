import Link from 'next/link'
import type { ReactNode } from 'react'
import './op-2026-0042/order.css'

type IconName = 'calendar' | 'clock' | 'file' | 'map-pin' | 'radio' | 'sparkles'

const iconPaths: Record<IconName, ReactNode> = {
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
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
  sparkles: (
    <>
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14ZM5 16l.7 1.3L7 18l-1.3.7L5 20l-.7-1.3L3 18l1.3-.7L5 16Z" />
    </>
  ),
}

function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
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
  { channel: 'Redes sociales', format: 'Reel', quantity: '2' },
  { channel: 'Transmisiones', format: 'En vivo en exteriores', quantity: '1' },
  { channel: 'BTL', format: 'Evento BTL', quantity: '1' },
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

export default function OrderDetailView({
  eventId,
  opId,
}: {
  eventId: string
  opId: string
}) {
  const clientName = opId === 'OP-2026-0051' ? 'Grupo Andino' : 'Aurora Cosmética S.A.S.'

  return (
    <main className="op-order-page" lang="es">
      <header className="op-order-header">
        <Link className="op-order-brand" href="/eventos">
          Radiopolis <span>Eventos</span>
        </Link>
        <nav className="topbar-nav" aria-label="Navegación principal">
          <Link href="/eventos">Eventos</Link>
          <Link href="/mi-area/tecnica">Mi área</Link>
          <Link href="/registrar-op">Registrar OP</Link>
        </nav>
        <div className="op-order-user">
          <span>Laura Gómez <i aria-hidden="true">·</i> Pauta</span>
          <span className="op-order-avatar" aria-hidden="true">LG</span>
        </div>
      </header>

      <div className="op-order-content">
        <nav className="op-order-breadcrumb" aria-label="Ruta de navegación">
          <Link href="/eventos">Eventos</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/eventos/${eventId}`}>Festival Gastronómico de Ejemplo</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{opId}</span>
        </nav>

        <section className="op-order-heading" aria-labelledby="order-title">
          <div>
            <p className="op-order-eyebrow">Documento operativo</p>
            <h1 id="order-title">Orden de pauta</h1>
            <p className="op-order-identifiers">
              <strong>{opId}</strong>
              <span aria-hidden="true">·</span>
              Documento fuente <strong>OP90001</strong>
            </p>
          </div>
          <div className="op-order-heading-status">
            <span className="op-order-status"><span aria-hidden="true" />Legalizada</span>
            <span className="op-order-updated">Emitida el 10 mar 2027</span>
          </div>
        </section>

        <section className="op-order-event" aria-labelledby="event-title">
          <div className="op-order-event-icon" aria-hidden="true">
            <Icon name="sparkles" size={19} />
          </div>
          <div className="op-order-event-copy">
            <span className="op-order-section-label">Evento asociado</span>
            <h2 id="event-title">Festival Gastronómico de Ejemplo</h2>
            <div className="op-order-event-meta">
              <span><Icon name="map-pin" />Parque Central de Ejemplo, Bogotá</span>
              <span><Icon name="calendar" />12–14 de marzo de 2027</span>
            </div>
          </div>
          <div className="op-order-date-block">
            <span>Periodo de pauta</span>
            <strong>01 — 14 mar</strong>
            <small>2027</small>
          </div>
        </section>

        <div className="op-order-layout">
          <div className="op-order-main">
            <section className="op-order-card" aria-labelledby="placements-title">
              <div className="op-order-card-heading">
                <div>
                  <span className="op-order-section-label">Lo contratado</span>
                  <h2 id="placements-title">Programación de la orden</h2>
                </div>
                <span className="op-order-record-count">7 ubicaciones</span>
              </div>

              <div className="op-order-placement-group">
                <div className="op-order-group-heading">
                  <span className="op-order-group-icon radio"><Icon name="radio" /></span>
                  <div>
                    <h3>Radio</h3>
                    <span>Emisoras y espacios al aire</span>
                  </div>
                  <strong>4</strong>
                </div>
                <div className="op-order-table-wrap">
                  <table className="op-order-table">
                    <thead>
                      <tr>
                        <th scope="col">Emisora / programa</th>
                        <th scope="col">Formato</th>
                        <th scope="col">Duración</th>
                        <th scope="col">Cantidad</th>
                      </tr>
                    </thead>
                    <tbody>
                      {radioPlacements.map((placement) => (
                        <tr key={`${placement.station}-${placement.format}`}>
                          <td>
                            <strong>{placement.station}</strong>
                            <span>{placement.program}</span>
                          </td>
                          <td>{placement.format}</td>
                          <td>{placement.duration}</td>
                          <td><strong>{placement.quantity}</strong> piezas</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="op-order-placement-group">
                <div className="op-order-group-heading">
                  <span className="op-order-group-icon digital"><Icon name="sparkles" /></span>
                  <div>
                    <h3>Marca digital y BTL</h3>
                    <span>Redes, transmisiones y activación</span>
                  </div>
                  <strong>3</strong>
                </div>
                <div className="op-order-table-wrap">
                  <table className="op-order-table op-order-table-digital">
                    <thead>
                      <tr>
                        <th scope="col">Canal</th>
                        <th scope="col">Formato</th>
                        <th scope="col">Cantidad</th>
                      </tr>
                    </thead>
                    <tbody>
                      {digitalPlacements.map((placement) => (
                        <tr key={`${placement.channel}-${placement.format}`}>
                          <td><strong>{placement.channel}</strong></td>
                          <td>{placement.format}</td>
                          <td>
                            <strong>{placement.quantity}</strong>{' '}
                            {placement.quantity === '1' ? 'acción' : 'acciones'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="op-order-source-note">
                <Icon name="file" size={14} />
                <span>Detalle transcrito del documento fuente. Los valores comerciales no se muestran en esta vista.</span>
              </p>
            </section>

            <section className="op-order-card op-order-history" aria-labelledby="history-title">
              <div className="op-order-card-heading">
                <div>
                  <span className="op-order-section-label">Trazabilidad</span>
                  <h2 id="history-title">Novedades de la orden</h2>
                </div>
                <span className="op-order-record-count">Según la OP</span>
              </div>
              <ol className="op-order-timeline">
                <li>
                  <span className="op-order-timeline-date">08 <small>MAR</small></span>
                  <span className="op-order-timeline-mark" aria-hidden="true" />
                  <div><strong>Ajuste de productos</strong><p>Solicitado por la agencia.</p></div>
                </li>
                <li>
                  <span className="op-order-timeline-date">10 <small>MAR</small></span>
                  <span className="op-order-timeline-mark" aria-hidden="true" />
                  <div><strong>Propuesta PW90001 legalizada</strong><p>Aprobada por el cliente para facturación.</p></div>
                </li>
              </ol>
            </section>
          </div>

          <aside className="op-order-aside">
            <section className="op-order-card" aria-labelledby="details-title">
              <div className="op-order-card-heading">
                <div>
                  <span className="op-order-section-label">Datos de la orden</span>
                  <h2 id="details-title">Información general</h2>
                </div>
              </div>
              <dl className="op-order-details">
                <div><dt>Anunciante</dt><dd>{clientName}</dd></div>
                <div><dt>Agencia</dt><dd>Agencia Ejemplo de Medios SAS</dd></div>
                <div><dt>Orden del cliente</dt><dd>55001-1</dd></div>
                <div><dt>Ciudad</dt><dd>Bogotá</dd></div>
              </dl>
              <div className="op-order-people">
                <span className="op-order-section-label">Responsables</span>
                <div className="op-order-person">
                  <span className="op-order-person-avatar">EC</span>
                  <div><strong>Ejecutivo Comercial 1</strong><small>Asignado a</small></div>
                </div>
                <div className="op-order-person">
                  <span className="op-order-person-avatar muted">AP</span>
                  <div><strong>Analista de Pauta</strong><small>Elaborado por</small></div>
                </div>
              </div>
            </section>

            <section className="op-order-card" aria-labelledby="areas-title">
              <div className="op-order-card-heading">
                <div>
                  <span className="op-order-section-label">Seguimiento</span>
                  <h2 id="areas-title">Preparación por área</h2>
                </div>
              </div>
              <p className="op-order-area-note">Estado de referencia; los avances se registran en Mi área.</p>
              <ul className="op-order-area-list">
                {areas.map((area) => (
                  <li key={area.nombre}>
                    <span className={`op-order-area-dot is-${area.estado}`} aria-hidden="true" />
                    <span>{area.nombre}</span>
                    <small>{areaStatusLabels[area.estado]}</small>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        <footer className="op-order-footer">
          <span><Icon name="clock" size={13} /> Datos ficticios de ejemplo</span>
          <span>Radiopolis Eventos</span>
        </footer>
      </div>
    </main>
  )
}
