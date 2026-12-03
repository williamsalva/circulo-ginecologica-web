# Ginecológica — sitios web

Proyecto Next.js que genera dos sitios con dominios distintos a partir del mismo código:

| Sitio | Variable | Desarrollo |
|---|---|---|
| Ginecológica Corporativo Médico (principal) | sin variable | `npx next dev -p 3000` |
| Clínica de Endometriosis | `NEXT_PUBLIC_SITE=clinica` | `NEXT_PUBLIC_SITE=clinica npx next dev -p 3002` |

El sitio se elige en `lib/site.ts`; `proxy.ts` separa las rutas de cada dominio.

## Variables de entorno

| Variable | Para qué sirve |
|---|---|
| `NEXT_PUBLIC_SITE` | `clinica` para compilar el sitio de la clínica. Sin valor compila el sitio principal. |
| `NEXT_PUBLIC_MAIN_SITE_URL` | URL pública del sitio principal. |
| `NEXT_PUBLIC_CLINIC_SITE_URL` | URL pública del sitio de la clínica. |

Estas variables son públicas (no contienen secretos) y viven en `.env` / `.env.production`.

## Repositorios

- `circulo-ginecologica-web`: sitio principal.
- `clinica-endometriosis-web`: mismo código con `NEXT_PUBLIC_SITE=clinica` en `.env`.
