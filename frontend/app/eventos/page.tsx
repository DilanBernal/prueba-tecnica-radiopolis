import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./events.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Eventos próximos | Radiopolis Eventos",
  description: "Eventos programados para los próximos 30 días.",
}

const areas = ["Comercial", "Pauta", "BTL", "Técnica", "Radio", "Digital"]

const events = [
  {
    title: "Activación Aurora",
    status: "Planificado",
    statusTone: "planned",
    date: "15 feb 2026 · 10:00",
    location: "Centro Comercial Andino",
    client: "Aurora Cosmética S.A.S.",
  },
  {
    title: "Lanzamiento Nova",
    status: "En preparación",
    statusTone: "preparing",
    date: "19 feb 2026 · 18:30",
    location: "Hotel El Nogal, Salón Principal",
    client: "Laboratorios Nova Colombia",
  },
  {
    title: "Feria de Verano",
    status: "Confirmado",
    statusTone: "confirmed",
    date: "24 feb 2026 · 09:00",
    location: "Parque de la 93",
    client: "Bebidas del Valle S.A.",
  },
  {
    title: "Podcast en vivo",
    status: "Planificado",
    statusTone: "planned",
    date: "03 mar 2026 · 19:00",
    location: "Estudio Central Radiopolis",
    client: "Editorial Horizonte",
  },
] as const

export default function UpcomingEventsPage() {
  return (
    <main className={`events-page ${inter.variable}`} lang="es">
      <header className="events-header">
        <a className="events-brand" href="#" aria-label="Radiopolis Eventos">
          Radiopolis Eventos
        </a>
        <div className="events-user">
          <span>Laura Gómez · Pauta</span>
          <span className="events-avatar" aria-hidden="true">LG</span>
        </div>
      </header>

      <div className="events-content">
        <section className="events-heading">
          <h1>Eventos próximos</h1>
          <p>Próximos 30 días · 8 eventos</p>
        </section>

        <section className="events-filters" aria-label="Filtros de eventos">
          <input
            type="search"
            aria-label="Buscar evento o cliente"
            placeholder="Buscar evento o cliente"
          />
          <select aria-label="Filtrar por área" defaultValue="">
            <option value="">Área: Todas</option>
            {areas.map((area) => <option key={area} value={area}>{`Área: ${area}`}</option>)}
          </select>
          <select aria-label="Filtrar por estado" defaultValue="">
            <option value="">Estado: Todos</option>
            <option value="Planificado">Estado: Planificado</option>
            <option value="En preparación">Estado: En preparación</option>
            <option value="Confirmado">Estado: Confirmado</option>
          </select>
        </section>

        <section className="events-list" aria-label="Lista de eventos">
          {events.map((event) => (
            <article className="event-card" key={event.title}>
              <header className="event-card-header">
                <h2>{event.title}</h2>
                <span className={`event-status ${event.statusTone}`}>
                  {event.status}
                </span>
              </header>
              <p className="event-details">{event.date} · {event.location}</p>
              <p className="event-client">{event.client}</p>
              <div className="event-areas" aria-label="Áreas del evento">
                {areas.map((area) => <span className="area-chip" key={area}>{area}</span>)}
              </div>
              <footer className="event-card-footer">
                <a href="#">Ver detalle <span aria-hidden="true">→</span></a>
              </footer>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}
