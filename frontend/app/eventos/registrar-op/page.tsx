"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import {
  opExtractionResponseSchema,
  opExtractionSchema,
  opFields,
  type OpExtractedData,
  type OpFieldName,
} from "@/lib/op-extraction";
import "./register-op.css";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const emptyData: OpExtractedData = {
  number: "",
  client: "",
  event: "",
  issueDate: "",
  total: "",
  discount: "",
  observations: "",
};

const requiredFields: OpFieldName[] = [
  "number",
  "client",
  "event",
  "issueDate",
  "total",
];

function getApiErrorMessage(payload: unknown) {
  if (typeof payload !== "object" || payload === null || !("error" in payload))
    return "";

  const details = payload.error;
  if (
    typeof details !== "object" ||
    details === null ||
    !("message" in details)
  )
    return "";

  return typeof details.message === "string" ? details.message : "";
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
  );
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
  );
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
  );
}

function formatFileSize(size: number) {
  if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} KB`;
  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
}

type SavedVersion = {
  version: number;
  event: string;
  client: string;
  fileName: string;
};

export default function RegisterOrderPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [formData, setFormData] = useState<OpExtractedData>(emptyData);
  const [savedVersions, setSavedVersions] = useState<
    Record<string, SavedVersion[]>
  >({});
  const [errorMessage, setErrorMessage] = useState("");
  const [savedMessage, setSavedMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const currentMissingFields = requiredFields.filter(
    (field) => !formData[field].trim(),
  );
  const canSave =
    !isLoading && selectedFile !== null && currentMissingFields.length === 0;

  async function processFile(file: File) {
    setErrorMessage("");
    setSavedMessage("");
    setSelectedFile(file);
    setFormData(emptyData);

    if (
      !file.name.toLowerCase().endsWith(".pdf") &&
      file.type !== "application/pdf"
    ) {
      setErrorMessage("Selecciona un archivo PDF para continuar.");
      return;
    }

    if (file.size === 0) {
      setErrorMessage("El archivo está vacío.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage("El PDF no puede superar los 10 MB.");
      return;
    }

    setIsLoading(true);

    try {
      const body = new FormData();
      body.append("file", file);

      const response = await fetch("/api/parse-pdf", {
        method: "POST",
        body,
      });

      let payload: unknown;

      try {
        payload = await response.json();
      } catch {
        throw new Error(
          "El servidor devolvió una respuesta que no se pudo leer.",
        );
      }

      if (!response.ok) {
        const message =
          getApiErrorMessage(payload) || "No se pudo procesar el archivo.";

        throw new Error(message);
      }

      const result = opExtractionResponseSchema.safeParse(payload);

      if (!result.success) {
        throw new Error(
          "La extracción devolvió datos incompletos. Intenta con otro PDF.",
        );
      }

      setFormData(result.data.data);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "No se pudo procesar el archivo.",
      );
      setSelectedFile(null);
    } finally {
      setIsLoading(false);
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) void processFile(file);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) void processFile(file);
  }

  function updateField(field: OpFieldName, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const parsedData = opExtractionSchema.safeParse(formData);
    if (
      !parsedData.success ||
      currentMissingFields.length > 0 ||
      !selectedFile
    ) {
      setErrorMessage(
        "Completa los datos obligatorios antes de guardar la OP.",
      );
      return;
    }

    const data = {
      ...parsedData.data,
      number: parsedData.data.number.trim().toUpperCase(),
    };
    const versions = savedVersions[data.number] ?? [];
    const version = versions.length + 1;

    setSavedVersions((current) => ({
      ...current,
      [data.number]: [
        ...(current[data.number] ?? []),
        {
          version,
          event: data.event,
          client: data.client,
          fileName: selectedFile.name,
        },
      ],
    }));
    setSavedMessage(
      `${data.number} quedó registrada como versión ${version} en esta sesión.`,
    );
    setSelectedFile(null);
    setFormData(emptyData);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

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
            <Link href="/registrar-op" aria-current="page">
              Registrar OP
            </Link>
          </nav>
          <div className="register-op-user">
            <span>Laura Gómez · Pauta</span>
            <span className="register-op-avatar" aria-label="Laura Gómez">
              LG
            </span>
          </div>
        </div>
      </header>

      <main className="register-op-content">
        <section
          className="register-op-intro"
          aria-labelledby="register-op-title"
        >
          <h1 id="register-op-title">Registrar OP</h1>
          <p>
            Sube el PDF, revisa los datos extraídos y guárdalo en esta sesión
          </p>
        </section>

        <section className="register-op-card" aria-labelledby="pdf-title">
          <h2 id="pdf-title">Archivo PDF</h2>
          <input
            ref={fileInputRef}
            className="register-op-file-input"
            id="pdf-upload"
            type="file"
            accept="application/pdf,.pdf"
            disabled={isLoading}
            onChange={handleFileChange}
          />
          <label
            className={`register-op-dropzone${isDragging ? " is-dragging" : ""}${isLoading ? " is-disabled" : ""}`}
            htmlFor="pdf-upload"
            onDragEnter={(event) => {
              event.preventDefault();
              if (!isLoading) setIsDragging(true);
            }}
            onDragOver={(event) => event.preventDefault()}
            onDragLeave={(event) => {
              const nextTarget = event.relatedTarget;
              if (
                !(nextTarget instanceof Node) ||
                !event.currentTarget.contains(nextTarget)
              ) {
                setIsDragging(false);
              }
            }}
            onDrop={handleDrop}
          >
            <span className="register-op-upload-icon">
              <UploadIcon />
            </span>
            <strong>
              {isLoading
                ? "Leyendo el PDF…"
                : "Arrastra el PDF aquí o haz clic para seleccionar"}
            </strong>
            <span>Máx. 10 MB · PDF con texto seleccionable</span>
          </label>

          {selectedFile && (
            <div className="register-op-file">
              <span className="register-op-file-status">
                <CheckIcon />
              </span>
              <span className="register-op-file-name">{selectedFile.name}</span>
              <span className="register-op-file-meta">
                {formatFileSize(selectedFile.size)}
              </span>
            </div>
          )}

          <p className="register-op-upload-note">
            El PDF se procesa en el servidor de la app; no se envía a ninguna
            base de datos ni se conserva.
          </p>
          {isLoading && (
            <p className="register-op-feedback" role="status">
              Extrayendo los datos de la orden…
            </p>
          )}
          {errorMessage && (
            <p className="register-op-feedback is-error" role="alert">
              {errorMessage}
            </p>
          )}
        </section>

        {selectedFile && !isLoading && !errorMessage && (
          <form onSubmit={handleSave}>
            <section
              className="register-op-card"
              aria-labelledby="extracted-title"
            >
              <div className="register-op-card-heading">
                <h2 id="extracted-title">Datos extraídos</h2>
                <p>Verifica y corrige la información antes de guardar.</p>
              </div>

              {currentMissingFields.length > 0 && (
                <p className="register-op-review-note" role="status">
                  Revisa y completa estos datos:{" "}
                  {currentMissingFields
                    .map((field) => opFields[field])
                    .join(", ")}
                  .
                </p>
              )}

              <div className="register-op-fields">
                <div className="register-op-field">
                  <label htmlFor="op-number">
                    {opFields.number} <span>*</span>
                  </label>
                  <input
                    id="op-number"
                    type="text"
                    value={formData.number}
                    onChange={(event) =>
                      updateField("number", event.target.value)
                    }
                    aria-invalid={currentMissingFields.includes("number")}
                    required
                  />
                </div>
                <div className="register-op-field">
                  <label htmlFor="op-client">
                    {opFields.client} <span>*</span>
                  </label>
                  <input
                    id="op-client"
                    type="text"
                    value={formData.client}
                    onChange={(event) =>
                      updateField("client", event.target.value)
                    }
                    aria-invalid={currentMissingFields.includes("client")}
                    required
                  />
                </div>
                <div className="register-op-field">
                  <label htmlFor="op-event">
                    {opFields.event} <span>*</span>
                  </label>
                  <input
                    id="op-event"
                    type="text"
                    value={formData.event}
                    onChange={(event) =>
                      updateField("event", event.target.value)
                    }
                    aria-invalid={currentMissingFields.includes("event")}
                    required
                  />
                </div>
                <div className="register-op-field">
                  <label htmlFor="op-date">
                    {opFields.issueDate} <span>*</span>
                  </label>
                  <input
                    id="op-date"
                    type="date"
                    value={formData.issueDate}
                    onChange={(event) =>
                      updateField("issueDate", event.target.value)
                    }
                    aria-invalid={currentMissingFields.includes("issueDate")}
                    required
                  />
                </div>
                <div className="register-op-field">
                  <label
                    className="register-op-sensitive-label"
                    htmlFor="op-amount"
                  >
                    <LockIcon />
                    {opFields.total} <span>*</span>
                  </label>
                  <input
                    id="op-amount"
                    type="text"
                    inputMode="numeric"
                    value={formData.total}
                    onChange={(event) =>
                      updateField("total", event.target.value)
                    }
                    aria-invalid={currentMissingFields.includes("total")}
                    required
                  />
                  <small>
                    COP · Impuestos incluidos · Visible solo para Comercial,
                    Pauta y BTL
                  </small>
                </div>
                <div className="register-op-field">
                  <label htmlFor="op-discount">{opFields.discount}</label>
                  <input
                    id="op-discount"
                    type="text"
                    value={formData.discount}
                    onChange={(event) =>
                      updateField("discount", event.target.value)
                    }
                  />
                  <small>
                    Porcentajes identificados en las partidas del documento.
                  </small>
                </div>
                <div className="register-op-field register-op-field-wide">
                  <label htmlFor="op-notes">{opFields.observations}</label>
                  <textarea
                    id="op-notes"
                    rows={3}
                    value={formData.observations}
                    onChange={(event) =>
                      updateField("observations", event.target.value)
                    }
                  />
                </div>
              </div>
            </section>

            <footer className="register-op-actions">
              <Link
                className="register-op-button register-op-button-secondary"
                href="/eventos"
              >
                Cancelar
              </Link>
              <button
                className="register-op-button register-op-button-primary"
                type="submit"
                disabled={!canSave}
              >
                Guardar OP
              </button>
            </footer>
          </form>
        )}

        {savedMessage && (
          <p className="register-op-feedback is-success" role="status">
            {savedMessage}
          </p>
        )}

        <section
          className="register-op-card register-op-session"
          aria-labelledby="session-title"
        >
          <div className="register-op-card-heading">
            <h2 id="session-title">OP registradas en esta sesión</h2>
            <p>
              Este prototipo no conserva los datos después de recargar la
              página.
            </p>
          </div>
          {Object.keys(savedVersions).length === 0 ? (
            <p className="register-op-empty">
              Todavía no has guardado ninguna OP.
            </p>
          ) : (
            <ul className="register-op-saved-list">
              {Object.entries(savedVersions).map(([number, versions]) => {
                const latestVersion = versions[versions.length - 1];

                return (
                  <li key={number}>
                    <span className="register-op-file-status">
                      <CheckIcon />
                    </span>
                    <div className="register-op-saved-copy">
                      <strong>{number}</strong>
                      <span>
                        {latestVersion.client} · {latestVersion.event}
                      </span>
                    </div>
                    <span className="register-op-version-count">
                      {versions.length}{" "}
                      {versions.length === 1 ? "versión" : "versiones"}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
