import type { Metadata } from 'next'
import TecnicaDashboard from './tecnica-dashboard'
import './tecnica.css'

export const metadata: Metadata = {
  title: 'Mi área — Técnica | Radiopolis Eventos',
  description: 'Seguimiento de tareas del área Técnica para eventos.',
}

export default function TecnicaPage() {
  return <TecnicaDashboard />
}
