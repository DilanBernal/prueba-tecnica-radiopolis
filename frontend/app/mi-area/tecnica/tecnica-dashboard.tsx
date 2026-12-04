'use client'

import Link from 'next/link'
import { useState } from 'react'

const taskItems = [
  {
    id: 'transmision',
    title: 'Revisar requerimientos de transmisión exterior',
    context: 'OP90001 · En vivo en exteriores',
    deadline: 'Límite 11 mar',
    status: 'En proceso',
  },
  {
    id: 'montaje',
    title: 'Validar requerimientos técnicos del BTL',
    context: 'OP90001 y OP90002 · Evento BTL',
    deadline: 'Límite 11 mar',
    status: 'Pendiente',
  },
  {
    id: 'prueba',
    title: 'Realizar prueba técnica previa al evento',
    context: 'Festival Gastronómico de Ejemplo',
    deadline: 'Límite 12 mar',
    status: 'Pendiente',
  },
] as const

const areaStatuses = ['Notificado', 'Recibido', 'En preparación', 'Listo'] as const
type AreaStatus = (typeof areaStatuses)[number]

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}

export default function TecnicaDashboard() {
  const [completedTasks, setCompletedTasks] = useState<string[]>([])
  const [areaStatus, setAreaStatus] = useState<AreaStatus>('En preparación')
  const [acknowledged, setAcknowledged] = useState(false)

  function toggleTask(taskId: string) {
    setCompletedTasks((current) =>
      current.includes(taskId)
        ? current.filter((id) => id !== taskId)
        : [...current, taskId],
    )
  }

  return (
    <div className="tecnica-page" lang="es">
      <header className="tecnica-header">
        <div className="tecnica-header-inner">
          <Link className="tecnica-brand" href="/eventos">
            Radiopolis Eventos
          </Link>
          <nav className="topbar-nav" aria-label="Navegación principal">
            <Link href="/eventos">Eventos</Link>
            <Link href="/mi-area/tecnica">Mi área</Link>
            <Link href="/registrar-op">Registrar OP</Link>
          </nav>
          <div className="tecnica-user">
            <span>Carlos Ruiz · Técnica</span>
            <span className="tecnica-avatar" aria-label="Carlos Ruiz">CR</span>
          </div>
        </div>
      </header>

      <main className="tecnica-content">
        <section className="tecnica-heading">
          <h1>Mi área — Técnica</h1>
          <p>Festival Gastronómico de Ejemplo · 2 órdenes asociadas</p>
        </section>

        <div className="tecnica-grid">
          <div className="tecnica-main-column">
            <section className="tecnica-card" aria-labelledby="tasks-title">
              <div className="tecnica-card-heading">
                <h2 id="tasks-title">Tareas asignadas</h2>
                <span className="tecnica-demo-tag">Referencia de preparación</span>
              </div>
              <ul className="tecnica-task-list">
                {taskItems.map((task) => {
                  const isComplete = completedTasks.includes(task.id)

                  return (
                    <li className="tecnica-task" key={task.id}>
                      <label className="tecnica-task-label">
                        <input
                          checked={isComplete}
                          onChange={() => toggleTask(task.id)}
                          type="checkbox"
                        />
                        <span className="tecnica-task-copy">
                          <span className={isComplete ? 'is-complete' : ''}>
                            {task.title}
                          </span>
                          <span className="tecnica-task-meta">
                            {task.context}
                            <span aria-hidden="true">·</span>
                            {task.deadline}
                          </span>
                        </span>
                      </label>
                      <span className={`tecnica-task-status${isComplete ? ' is-ready' : ''}`}>
                        <span aria-hidden="true" />
                        {isComplete ? 'Lista' : task.status}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </section>

            <section className="tecnica-card" aria-labelledby="updates-title">
              <h2 id="updates-title">Novedades de las órdenes</h2>
              <ul className="tecnica-update-list">
                <li className="tecnica-update">
                  <BellIcon />
                  <div className="tecnica-update-copy">
                    <span>Ajuste de productos solicitado por la agencia · OP90001</span>
                    <time dateTime="2027-03-08">8 mar 2027</time>
                  </div>
                  <button
                    className="tecnica-ack-button"
                    disabled={acknowledged}
                    onClick={() => setAcknowledged(true)}
                    type="button"
                  >
                    {acknowledged ? 'Recibido' : 'Acusar recibo'}
                  </button>
                </li>
                <li className="tecnica-update">
                  <BellIcon />
                  <div className="tecnica-update-copy">
                    <span>OP90002 legalizada con aprobación del cliente</span>
                    <time dateTime="2027-03-11">11 mar 2027</time>
                  </div>
                  <span className="tecnica-update-status">Registrada en OP</span>
                </li>
              </ul>
            </section>
          </div>

          <aside className="tecnica-aside">
            <section className="tecnica-card tecnica-status-card" aria-labelledby="area-status-title">
              <h2 id="area-status-title">Estado de mi área</h2>
              <p className="tecnica-status-note">
                Estado de referencia; la OP no registra avances de Técnica.
              </p>
              <div className="tecnica-status-options" role="radiogroup" aria-label="Estado del área Técnica">
                {areaStatuses.map((status) => (
                  <label className="tecnica-status-option" key={status}>
                    <input
                      checked={areaStatus === status}
                      name="area-status"
                      onChange={() => setAreaStatus(status)}
                      type="radio"
                      value={status}
                    />
                    <span>{status}</span>
                  </label>
                ))}
              </div>
              <button
                className="tecnica-ready-button"
                onClick={() => setAreaStatus('Listo')}
                type="button"
              >
                Marcar como listo
              </button>
            </section>

            <section className="tecnica-card tecnica-event-card" aria-labelledby="event-summary-title">
              <h2 id="event-summary-title">Resumen del evento</h2>
              <h3>Festival Gastronómico de Ejemplo</h3>
              <p>12–14 mar 2027</p>
              <p>Parque Central de Ejemplo · Bogotá</p>
              <div className="tecnica-orders">
                <div>
                  <span>Bebidas Ficticias del Valle SAS</span>
                  <strong>OP90001</strong>
                </div>
                <div>
                  <span>Electrodomésticos Imaginarios SAS</span>
                  <strong>OP90002</strong>
                </div>
              </div>
              <Link className="tecnica-event-link" href="/eventos">
                Ver órdenes asociadas <span aria-hidden="true">→</span>
              </Link>
            </section>
          </aside>
        </div>

        <footer className="tecnica-footer">
          <span>Radiopolis Eventos</span>
          <span>Tareas y estado de referencia · Interacciones de demostración</span>
        </footer>
      </main>
    </div>
  )
}
