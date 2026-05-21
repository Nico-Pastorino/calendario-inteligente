# Calendario Inteligente

PWA simple para organizar eventos, ver fechas libres y detectar semanas vacias.

## Funciones

- Calendario mensual, semanal y lista de eventos.
- Carga, edicion y eliminacion de eventos.
- Analisis automatico de los proximos 21 dias.
- Vista de organizacion con proximos eventos, fechas libres y resumen mensual.
- Manifest y service worker para instalacion como PWA.

## Desarrollo

```bash
npm install
npm run dev
```

La app funciona con datos demo si Supabase no esta configurado.

## Supabase

Crear las variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Ejecutar `supabase/schema.sql` en el SQL editor. La unica tabla principal es:

```sql
events (
  id,
  title,
  date,
  start_time,
  end_time,
  location,
  description,
  category,
  color,
  created_at,
  updated_at
)
```

## Deploy

Listo para Vercel. Para PWA completa usar HTTPS en produccion.
