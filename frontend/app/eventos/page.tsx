import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Link from "next/link"
import "./events.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Eventos próximos | Radiopolis Eventos",
  description: "Eventos programados para los próximos 30 días.",
}

const areas = ["Pauta", "Radio", "Digital", "BTL"]

const events = [
  {
    id: "festival-gastronomico-ejemplo",
    title: "Festival Gastronómico de Ejemplo",
    status: "2 OP legalizadas",
    statusTone: "confirmed",
    date: "12–14 mar 2027",
    location: "Parque Central de Ejemplo, Bogotá",
    clients: [
      { name: "Bebidas Ficticias del Valle SAS", order: "OP90001" },
      { name: "Electrodomésticos Imaginarios SAS", order: "OP90002" },
    ],
  },
] as const

export default function UpcomingEventsPage() {
  return (
    <main className={`events-page ${inter.variable}`} lang="es">
      <header className="events-header">
        <Link className="events-brand" href="/" aria-label="Radiopolis Eventos">
          Radiopolis Eventos
        </Link>
        <nav className="topbar-nav" aria-label="Navegación principal">
          <Link href="/eventos">Eventos</Link>
          <Link href="/mi-area/tecnica">Mi área</Link>
          <Link href="/registrar-op">Registrar OP</Link>
        </nav>
        <div className="events-user">
          <span>Laura Gómez · Pauta</span>
          <span className="events-avatar" aria-hidden="true">LG</span>
        </div>
      </header>

      <div className="events-content">
        <section className="events-heading">
          <h1>Eventos próximos</h1>
          <p>1 evento · 2 OP asociadas</p>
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
            <option value="Legalizada">Estado: Legalizada</option>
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
              <div className="event-clients" aria-label="Clientes y órdenes asociadas">
                {event.clients.map((client) => (
                  <p className="event-client" key={client.order}>
                    <span>{client.name}</span>
                    <span className="event-order">{client.order}</span>
                  </p>
                ))}
              </div>
              <div className="event-areas" aria-label="Áreas del evento">
                {areas.map((area) => <span className="area-chip" key={area}>{area}</span>)}
              </div>
              <footer className="event-card-footer">
                <Link className="event-card-link" href={`/eventos/${event.id}`}>
                  Ver detalle <span aria-hidden="true">→</span>
                </Link>
              </footer>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}
