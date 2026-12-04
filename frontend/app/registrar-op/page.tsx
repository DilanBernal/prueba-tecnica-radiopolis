import type { Metadata } from 'next'
import RegisterOrderPage from '../eventos/registrar-op/page'

export const metadata: Metadata = {
  title: 'Registrar OP | Radiopolis Eventos',
  description: 'Revisión visual de la información de una orden de pauta.',
}

export default function RegisterOrderAliasPage() {
  return <RegisterOrderPage />
}
