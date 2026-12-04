Guía para agentes de código que trabajen en este proyecto. Es un documento vivo: actualízalo cuando cambie el esquema, la arquitectura o las convenciones.

## Project overview

Aplicación interna para **Radiopolis**, un grupo de medios con emisoras de radio, marcas digitales y un área de eventos (BTL). Resuelve un problema operativo concreto: la información de cada evento está fragmentada entre la OP (orden de pauta, un PDF emitido por un CRM no integrable), la cotización de BTL y la orden del cliente. No hay lugar único, ni trazabilidad, ni versionado, ni seguimiento de preparación por área. Algunas OP llegan 1–2 días antes del evento y se ajustan después.

La aplicación centraliza esa información, asocia OP–evento–cliente, respeta permisos por rol y por dato, registra quién recibió qué y cuándo, versiona cambios y muestra el estado de preparación de cada área.

## Stack y decisiones de arquitectura

- **Frontend + Backend:** Next.js (App Router), desplegado en Vercel.
- **Base de datos:** PostgreSQL en Supabase.
- **Autenticación:** Supabase Auth con Google OAuth (las cuentas corporativas de Google ya existen).
- **Autorización:** RLS de Supabase para filas + vistas por rol para ocultar columnas financieras.
- **Almacenamiento de PDFs:** Supabase Storage o Google Drive (PDFs originales de OP y cotización).
- **Sincronización con Google Workspace:** Route Handlers de Next.js y/o n8n (opcional, no bloqueante).
- **Extracción de PDF:** Route Handler `/api/parse-pdf` usa `@firecrawl/pdf-inspector` para procesar PDF con texto seleccionable en el servidor, extrae campos generales de OP y los valida con Zod; no envía el documento a un servicio externo.
- **Registro de OP (prototipo):** la revisión y las versiones se mantienen solo en memoria de la sesión; no hay persistencia ni OCR para PDF escaneados.
- **Notificaciones:** Route Handler `/api/notify` que consulta vistas filtradas por rol; nunca incluye montos a Técnica, Radio ni Digital.

## Estructura del repositorio

```
/
├── app/                    # App Router de Next.js
│   ├── (auth)/             # Rutas de autenticación
│   ├── (dashboard)/        # Vistas por rol
│   └── api/                # Route Handlers
│       ├── parse-pdf/
│       ├── sync/google/
│       └── notify/
├── components/             # Componentes React
├── lib/
│   ├── supabase/           # Clientes server/client de Supabase
│   ├── auth/               # Helpers de sesión y rol
│   ├── schemas/            # Schemas Zod (incluye schema de extracción de OP)
│   └── google/             # Clientes de Google Workspace
├── supabase/
│   ├── config.toml         # Configuración de Supabase local
│   ├── migrations/         # Migraciones SQL versionadas
│   └── seed.sql            # Datos ficticios para desarrollo y prototipo
├── types/                  # Tipos generados desde Supabase
└── AGENTS.md
```

## Directories
- `/frontend` Aca esta almacenado el frontend de nextjs

## Setup commands
- Entrar a la carpeta del frontend `cd ./frontend` si vas a trabajar con frontend
- Instalar dependencias: `pnpm install`
- Iniciar servidor de desarrollo: `pnpm dev`
- Correr tests: `pnpm test`
- Lint: `pnpm lint`
- Type check: `pnpm typecheck`
- Iniciar Supabase local: `supabase --workdir .. start` (con Docker Desktop activo)
- Aplicar migraciones locales: `supabase --workdir .. db reset`
- Generar tipos desde Supabase: `pnpm db:types`

## Code style

- **TypeScript en modo estricto.** No usar `any` sin justificación en comentario.
- **Comillas simples, sin punto y coma** (consistente con el resto del proyecto).
- **Patrones funcionales** donde sea posible; evitar clases innecesarias.
- **Server Components por defecto.** Usar `'use client'` solo cuando se requiera interactividad.
- **Nombres de archivos en kebab-case**; nombres de componentes en PascalCase.
- **Consultas a Supabase:** siempre a través de las vistas por rol, nunca a tablas con montos desde componentes visibles a áreas no autorizadas.
- **No sobreescribir rutas si no se te esta pidiendo**: Si te estoy pidiendo que generes una pantalla y en la ruta que lo planeaste ya hay una pantalla tienes que buscar una ruta distinta que se adapte igual de bien al contexto de la pantalla

## Reglas de dominio (no negociables)

- **La OP no se edita.** El PDF es evidencia comercial emitida por el CRM. Se adjunta, no se altera. Los cambios se registran como nueva `op_version`.
- **Un evento puede tener varios clientes; un cliente puede tener varias OP para el mismo evento.** No asumir 1:1.
- **Los valores financieros solo los ven Comercial, Pauta y BTL.** El permiso es por dato, no solo por pantalla. Nunca incluir montos en notificaciones, exports ni HTML a Técnica, Radio o Digital.
- **RLS filtra filas, no columnas.** Para ocultar montos se usan vistas por rol (`security invoker`) o privilegios por columna. No confiar solo en RLS para datos financieros.
- **“Área lista” es un estado explícito** en `estado_area_evento` (notificado → recibido → en_preparacion → listo), con timestamp y responsable.
- **Cambios tardíos:** una OP ajustada genera nueva `op_version` con `estado = 'vigente'` y la anterior pasa a `'reemplazada'`; se notifica el delta con marca de urgencia y se registra en `log_cambio`.
- **Trabajadores no se borran:** se desactivan con `activo = false` para no romper FKs `restrict` en trazabilidad.

## Modelo de datos (resumen)

Tablas principales, agrupadas por dominio:

- **Maestras:** `area`, `rol`, `trabajador`, `cliente`.
- **Evento y venta:** `evento`, `evento_cliente`, `venta`.
- **Documentos:** `op`, `op_version`, `cotizacion`, `orden_cliente`.
- **Operación:** `tarea_evento_area`, `estado_area_evento`.
- **Trazabilidad:** `notificacion`, `acuse_recibo`, `log_cambio`, `sincronizacion_google`.

Reglas de integridad clave:
- `op.numero_op` único; `op_version` único por `(op_id, numero_version)`.
- `evento_cliente` único por `(evento_id, cliente_id)`.
- `estado_area_evento` único por `(evento_id, area_id)`.
- `acuse_recibo` único por `(notificacion_id, trabajador_id)`.
- `area.puede_ver_valores` determina qué áreas consultan vistas con montos.
- Índices en todas las FKs y en `evento.fecha_inicio`, `evento.estado`, `notificacion.fecha_envio`, `log_cambio.fecha`.

## Datos de ejemplo
- Usa los archivos en `.vscode\docs\OP de ejemplo.md` y `.vscode\docs\OP de ejemplo 2.md` para guiarte de los datos que salen en op
 
## Seguridad

- **Nunca usar datos reales de clientes ni credenciales en el repositorio.** Solo datos ficticios en `db/seed.sql`.
- **Variables de entorno** en `.env.local` (no versionado). Documentar las necesarias en `.env.example` sin valores.
- **Service role key de Supabase** solo en Route Handlers del servidor; nunca en el cliente.
- **Google OAuth:** scopes mínimos necesarios (email, profile, y los de Directory/Drive solo si se usan en el servidor).
- **Vistas por rol:** crearlas con `security invoker` para que respeten RLS; verificar que ninguna vista exponga montos a áreas no autorizadas.
- **Notificaciones:** filtrar campos por área antes de enviar; los montos no salen a Técnica, Radio ni Digital.

## Testing instructions

- Correr la suite completa: `pnpm test`.
- Antes de commitear: `pnpm lint && pnpm typecheck && pnpm test`.
- Tests de extracción de PDF: validar que el JSON extraído cumple el schema Zod; si no, debe caer en cola de revisión manual.
- Tests de permisos: verificar que un usuario de Técnica no recibe montos en la respuesta de la vista ni en notificaciones.
- Tests de versionado: una nueva `op_version` marca la anterior como `reemplazada` y registra `log_cambio`.
- Agregar o actualizar tests para el código que se cambie, aunque no se pida explícitamente.

## PR instructions

- Formato de título: `[<área>] <Título>` (ej. `[op] Añadir versionado de OP`).
- Siempre correr `pnpm lint`, `pnpm typecheck` y `pnpm test` antes de commitear.
- Describir en el PR qué problema del dominio resuelve, no solo qué archivos cambia.
- Si se agrega una tabla o columna, incluir migración SQL y política RLS correspondiente.
- Si se agrega una vista por rol, verificar que no exponga montos a áreas no autorizadas.

## Convenciones de agente

- **Leer este archivo antes de proponer cambios de esquema o arquitectura.**
- **No inventar campos ni tablas** que no estén en el modelo; si falta algo, proponerlo con justificación y migración.
- **No usar `service_role` en el cliente.** Si un agente sugiere hacerlo, rechazarlo.
- **No asumir que RLS oculta columnas.** Si se necesita ocultar montos, usar vistas por rol.
- **No proponer microservicios, NestJS ni Angular** salvo que el usuario lo pida explícitamente; la decisión está tomada y justificada.
- **Mantener los datos de ejemplo ficticios.** Nunca introducir datos reales ni credenciales.
- **Si una instrucción del usuario contradice este archivo, gana el usuario**; actualizar este archivo si la contradicción es permanente.

## Diseño e interfaz (UI)
- La fuente de verdad visual del proyecto está en `DESIGN.md`.
- Antes de crear componentes UI, pantallas o cambios de estilos/tokens, lee `DESIGN.md` y sigue sus reglas de color, tipografía, espaciado y componentes.

### Stitch MCP
- Reutilizar el proyecto Stitch **Radiopolis - Login** para pantallas de autenticación; no preguntarle al usuario qué proyecto usar mientras siga accesible.
- **Project ID:** `78585669911023398`. En herramientas Stitch que reciben `projectId`, pasar este ID sin el prefijo `projects/`.
- **Design system:** `assets/f374690f3fd641bba5c6618dd82097d8`.
- Pantallas existentes:
  - Escritorio: `fd7fb260718a4e8cac6b003d19aee5f0` — `projects/78585669911023398/screens/fd7fb260718a4e8cac6b003d19aee5f0`.
  - Móvil: `fd52f64bfa8748ba86ac7e6950c92d5c` — `projects/78585669911023398/screens/fd52f64bfa8748ba86ac7e6950c92d5c`.
- Acceder mediante la conexión MCP `stitch` ya configurada. Para retomar el trabajo, listar las pantallas del proyecto o consultar sus detalles con las herramientas Stitch; usar `edit_screens` para modificar pantallas existentes y `generate_screen_from_text` para crear variantes nuevas.
- Mantener `DESIGN.MD` como fuente de verdad visual y revisar que el resultado de Stitch conserve sus tokens. No guardar API keys ni credenciales del MCP en este archivo o en el repositorio.
