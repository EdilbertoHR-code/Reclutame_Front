# Reclutame Frontend Architecture

This project follows a feature-first Next.js App Router structure.

## Main Rule

`app/` owns routing only. Real page implementations, UI, data, types and
services belong inside `features/`.

## Folders

- `app/`: route groups and thin route files only.
- `features/`: business modules. Pages and design live here.
- `shared/`: cross-cutting config, providers, utilities, hooks and types.
- `public/`: static assets only.

## Route Groups

- `app/(public)`: public routes like `/`, `/vacantes` and `/precios`.
- `app/(auth)`: auth routes like `/auth/login` and `/auth/registro`.
- `app/(dashboard)`: role dashboards for candidate, company, recruiter and admin.

Route groups do not change the URL. For example:

- `app/(dashboard)/candidato/[section]/page.tsx` maps to `/candidato/dashboard`
- `app/(public)/vacantes/page.tsx` maps to `/vacantes`

## Page Placement

Every real page component belongs to its feature:

- Public pages: `features/public/pages`
- Auth pages: `features/auth/pages`
- Candidate pages: `features/candidatos/pages`
- Company pages: `features/empresa/pages`
- Recruiter pages: `features/reclutador/pages`
- Admin pages: `features/super-admin/pages`

The files in `app/` should stay small and import from those feature pages.

## Feature Modules

- `features/public`: landing, public vacancies and pricing.
- `features/auth`: login, register and session pages.
- `features/candidatos`: candidate dashboard sections, profile, vacancies,
  applications, interviews, CV analysis and gamification.
- `features/empresa`: company dashboard sections, profile, recruiters,
  vacancies, candidates, reports and payments.
- `features/reclutador`: recruiter dashboard sections, candidate tracking,
  ranking IA, interviews and reports.
- `features/super-admin`: users, companies, plans, payments, IA config and logs.
- `features/layouts`: shared visual shells, such as dashboard layouts.
- `features/system`: error and not-found UI.

Create new feature folders such as `features/pagos`, `features/reportes`,
`features/ia` or `features/vacantes` only when those modules get real pages,
components or business logic.

## Shared Layer

- `shared/config`: navigation, route constants and global configuration.
- `shared/providers`: app-wide React providers.
- `shared/lib`: framework-agnostic helpers when needed.
- `shared/types`: types reused across features when needed.
- `shared/hooks`: reusable React hooks when needed.

Keep imports flowing from `app -> features -> shared`. Avoid importing from one
business feature into another unless it is intentionally shared.
