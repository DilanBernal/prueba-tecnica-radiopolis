# Radiopolis Eventos

Aplicación interna para centralizar la operación de eventos de Radiopolis. Hoy la información vive fragmentada entre la OP (orden de pauta emitida por el CRM), la cotización de BTL y la orden del cliente; este proyecto busca un único lugar donde asociar OP, evento y cliente, con permisos por rol y por dato, versionado de cambios y seguimiento del estado de preparación de cada área.

## Stack

- **Next.js (App Router)** + TypeScript + Tailwind CSS en `frontend/`.
- **PostgreSQL en Supabase** (Auth, Storage y RLS) en `supabase/`.
- **Supabase CLI** para el entorno local.

## Requisitos

- Node.js 20+
- pnpm 10+
- Docker Desktop (para Supabase local)

## Inicio rápido

```bash
# 1. Dependencias (CLI de Supabase en la raíz y app en frontend)
pnpm install
pnpm --dir frontend install

# 2. Levantar Supabase local y aplicar migraciones + seed
pnpm exec supabase start
pnpm exec supabase db reset

# 3. Ver credenciales locales (URL y publishable key)
pnpm exec supabase status

# 4. Configurar variables de entorno
cd frontend
cp .env.example .env.local   # En Windows: copy .env.example .env.local
# Completar NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

# 5. Iniciar la app
pnpm dev
```

La aplicación queda en [http://localhost:3000](http://localhost:3000). Supabase Studio en [http://localhost:54323](http://localhost:54323).

> Desde `frontend/` también podés usar `supabase --workdir .. start` si tenés la CLI global instalada.

## Estructura

```
frontend/          # App Router, componentes y estilos
supabase/          # config.toml, migraciones y seed (datos ficticios)
AGENTS.md          # Contexto de dominio, convenciones y reglas de negocio
DESIGN.MD          # Fuente de verdad visual (colores, tipografía, componentes)
```

## Reglas importantes

- La OP no se edita: los cambios generan una nueva `op_version`.
- El registro de OP desde PDF es un prototipo: extrae datos generales de PDF con texto seleccionable y mantiene las OP/versiones solo en memoria de la sesión.
- Los montos solo los ven Comercial, Pauta y BTL. Nunca incluirlos en vistas, notificaciones ni exports de otras áreas.
- No usar datos reales ni credenciales en el repositorio. Solo datos ficticios en `supabase/seed.sql`.
- La service role key de Supabase nunca va al cliente.
- Antes de tocar esquema, permisos o UI, leer `AGENTS.md` y `DESIGN.MD`.

## Comandos útiles

| Comando | Descripción |
| --- | --- |
| `pnpm dev` (en `frontend/`) | Servidor de desarrollo |
| `pnpm build` / `pnpm start` | Build y ejecución de producción |
| `pnpm lint` | Lint del frontend |
| `pnpm test` | Pruebas focalizadas del parser de OP |
| `pnpm exec supabase status` | Estado y credenciales locales |
| `pnpm exec supabase db reset` | Recrear la base local con migraciones y seed |
