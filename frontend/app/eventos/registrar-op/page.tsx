import type { Metadata } from 'next'
import Link from 'next/link'
import './register-op.css'

export const metadata: Metadata = {
  title: 'Registrar OP | Radiopolis Eventos',
  description: 'Revisión visual de la información de una orden de pauta.',
}

function UploadIcon() {
  return (
    <svg
      aria-hidden="true"
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m17 8-5-5-5 5M12 3v12" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m20 6-11 11-5-5" />
    </svg>
  )
}

function SelectChevron() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export default function RegisterOrderPage() {
  return (
    <div className="register-op-page" lang="es">
      <header className="register-op-header">
        <div className="register-op-header-inner">
          <Link className="register-op-brand" href="/eventos">
            Radiopolis Eventos
          </Link>
          <nav className="topbar-nav" aria-label="Navegación principal">
            <Link href="/eventos">Eventos</Link>
            <Link href="/mi-area/tecnica">Mi área</Link>
            <Link href="/registrar-op">Registrar OP</Link>
          </nav>
          <div className="register-op-user">
            <span>Laura Gómez · Pauta</span>
            <span className="register-op-avatar" aria-label="Laura Gómez">LG</span>
          </div>
        </div>
      </header>

      <main className="register-op-content">
        <section className="register-op-intro" aria-labelledby="register-op-title">
          <h1 id="register-op-title">Registrar OP</h1>
          <p>Sube el PDF y revisa los datos extraídos antes de guardar</p>
        </section>

        <section className="register-op-card" aria-labelledby="pdf-title">
          <h2 id="pdf-title">Archivo PDF</h2>
          <div className="register-op-dropzone">
            <span className="register-op-upload-icon"><UploadIcon /></span>
            <strong>Arrastra el PDF aquí o haz clic para seleccionar</strong>
            <span>Máx. 10 MB · PDF</span>
          </div>
          <div className="register-op-file">
            <span className="register-op-file-status"><CheckIcon /></span>
            <span className="register-op-file-name">OP90001.pdf</span>
            <span className="register-op-file-meta">Documento de ejemplo</span>
          </div>
        </section>

        <section className="register-op-card" aria-labelledby="extracted-title">
          <div className="register-op-card-heading">
            <h2 id="extracted-title">Datos extraídos</h2>
            <p>Revisa la información de la orden de pauta.</p>
          </div>

          <div className="register-op-fields">
            <div className="register-op-field">
              <label htmlFor="op-number">Número de OP <span>*</span></label>
              <input id="op-number" type="text" value="OP90001" readOnly />
            </div>
            <div className="register-op-field">
              <label htmlFor="op-client">Cliente <span>*</span></label>
              <input id="op-client" type="text" value="Bebidas Ficticias del Valle SAS" readOnly />
            </div>
            <div className="register-op-field">
              <label htmlFor="op-event">Evento <span>*</span></label>
              <input id="op-event" type="text" value="Festival Gastronómico de Ejemplo" readOnly />
            </div>
            <div className="register-op-field">
              <label htmlFor="op-date">Fecha de emisión <span>*</span></label>
              <input id="op-date" type="text" value="10 mar 2027" readOnly />
            </div>
            <div className="register-op-field">
              <label className="register-op-sensitive-label" htmlFor="op-amount">
                <LockIcon />
                Monto total <span>*</span>
              </label>
              <input id="op-amount" type="text" value="$ 56.215.600" readOnly />
              <small>Impuestos incluidos · Visible solo para Comercial, Pauta y BTL</small>
            </div>
            <div className="register-op-field">
              <label htmlFor="op-discount">Descuento</label>
              <input id="op-discount" type="text" value="Variable por producto" readOnly />
              <small>Los descuentos se especifican por producto en la OP.</small>
            </div>
            <div className="register-op-field register-op-field-wide">
              <label htmlFor="op-notes">Observaciones</label>
              <textarea
                id="op-notes"
                rows={3}
                value="Evento: Festival Gastronómico de Ejemplo, 12 al 14 de marzo de 2027, Parque Central de Ejemplo. 08 MAR: ajuste de productos solicitado por la agencia. 10 MAR: propuesta PW90001 legalizada con aprobación del cliente para facturación."
                readOnly
              />
            </div>
          </div>
        </section>

        <section className="register-op-card" aria-labelledby="association-title">
          <h2 id="association-title">Asociación</h2>
          <div className="register-op-fields">
            <div className="register-op-field">
              <label>Evento</label>
              <div className="register-op-select" aria-label="Evento seleccionado">
                <span>Festival Gastronómico de Ejemplo</span>
                <SelectChevron />
              </div>
            </div>
            <div className="register-op-field">
              <label>Cliente</label>
              <div className="register-op-select" aria-label="Cliente seleccionado">
                <span>Bebidas Ficticias del Valle SAS</span>
                <SelectChevron />
              </div>
            </div>
          </div>
          <div className="register-op-version">
            <span className="register-op-checkbox" aria-hidden="true">
              <CheckIcon />
            </span>
            <span>Marcar como versión vigente</span>
          </div>
        </section>

        <footer className="register-op-actions">
          <Link className="register-op-button register-op-button-secondary" href="/eventos">
            Cancelar
          </Link>
          <button className="register-op-button register-op-button-primary" type="button">
            Guardar OP
          </button>
        </footer>
      </main>
    </div>
  )
}
