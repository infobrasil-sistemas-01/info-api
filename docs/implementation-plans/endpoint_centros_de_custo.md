# Plano de Implementação: Endpoint de Centros de Custo (`CENTROS`)

## Goal Description

Implementar o módulo `CostCenterModule` (`src/modules/cost-center/`) expondo o endpoint de leitura `GET /api/v1/cost-centers` para consulta dos centros de custo da tabela `CENTROS`, retornando todos os campos do DDL com busca textual, filtro opcional por situação e paginação padrão (`PaginatedResponse` + `X-Request-Count`), protegido por permissão dedicada (`tenant.cost-centers.view`).

---

## Open Questions

> [!NOTE]
> **Confirmação rápida (opcional):**
> - Deseja incluir `'Centros de Custo': { read: true, create: false, update: false, delete: false }` também no formulário público de solicitação de integração (`src/modules/integration-request/templates/form.html`), além de `client-core.js` e `admin-core.js`? *(Proposta padrão: sim, habilitar leitura no `form.html`, `client-core.js` e `admin-core.js`).*

---

## Proposed Changes

### RBAC & Catálogo de Permissões

#### [MODIFY] `src/infra/rbac/catalog/permissions.catalog.ts`
Adicionar a permissão dedicada:
```ts
{
  key: 'tenant.cost-centers.view',
  descricao: 'Visualizar centros de custo do tenant',
  module: 'tenant',
},
```

#### [MODIFY] `prisma/sync_permissions.sql` e `prisma/seed_admin_permissions.sql`
Registrar `'tenant.cost-centers.view'` nos scripts de sincronização e seed de permissões do Admin.

#### [MODIFY] `src/modules/integration-request/templates/assets/admin-core.js`, `client-core.js` e `form.html`
- `admin-core.js` (`LABEL_MAP`): `'cost-centers': 'Centros de Custo'`
- `client-core.js` (`Translations.modules` e `ScopeExpansion.catalog`): `'cost-centers': 'Centros de Custo'` e `{ resource: 'Centros de Custo', prefix: 'tenant.cost-centers', actions: ['read'] }`
- `form.html` (`moduleConfig`): `'Centros de Custo': { read: true, create: false, update: false, delete: false }`

---

### Módulo CostCenter (`src/modules/cost-center/`)

#### [NEW] `src/modules/cost-center/dto/get-cost-centers-query.dto.ts`
Schema Zod + `GetCostCentersQueryDto`:
- `page`: `z.coerce.number().int().min(1).default(1)`
- `pageSize`: `z.coerce.number().int().min(1).max(500).default(100)`
- `search`: `z.string().trim().min(3, 'Pesquisa precisa ter pelo menos 3 caracteres.').max(100).optional()`
- `situation`: `z.enum(['A', 'I']).optional()` (filtro opcional por `CEN_SITUACAO`)

#### [NEW] `src/modules/cost-center/dto/cost-center-response.dto.ts`
`CostCenterResponseDto` contemplando todas as colunas do DDL `CENTROS`:
- `CEN_CODIGO`, `CEN_DESCRICAO`, `GRC_CODIGO`, `CEN_DESPESA`, `CEN_VALORPREVISAO`, `CEN_SITUACAO`, `BAN_CONTA`, `CEN_RATEIO`, `CEN_DESTINOFINANCEIRO`, `CEN_PARTICIPADRE`, `CEN_TIPODESPESA`.

#### [NEW] `src/modules/cost-center/cost-center.service.ts`
`get(credentialsId, page, pageSize, search, situation, includeCount)`:
- Query Firebird:
  ```sql
  SELECT FIRST ? SKIP ?
    CEN_CODIGO,
    CEN_DESCRICAO,
    GRC_CODIGO,
    CEN_DESPESA,
    CAST(CEN_VALORPREVISAO AS NUMERIC(15,2)) AS CEN_VALORPREVISAO,
    CEN_SITUACAO,
    BAN_CONTA,
    CEN_RATEIO,
    CEN_DESTINOFINANCEIRO,
    CEN_PARTICIPADRE,
    CEN_TIPODESPESA
  FROM CENTROS
  WHERE 1=1
  ```
- Filtros opcionais:
  - `situation`: `AND CEN_SITUACAO = ?`
  - `search`: `AND UPPER(CEN_DESCRICAO) LIKE UPPER(?)` (`%search%`)
- Ordenação: `ORDER BY CEN_CODIGO`
- Suporte a `includeCount` (`SELECT COUNT(*) AS TOTAL FROM CENTROS ...`), retornando `new PaginatedResponse(rows, total, page, pageSize)`.

#### [NEW] `src/modules/cost-center/cost-center.controller.ts`
- `@ApiTags('Cost Centers')`, `@ApiBearerAuth()`, `@UseGuards(JwtAuthGuard, PermissionsGuard)`, `@Controller('cost-centers')`
- `@Get()` com `@RequirePermissions({ allOf: ['tenant.cost-centers.view'] })`, `@IncludeCount()` e documentação Swagger (`X-Request-Count`, query params e `CostCenterResponseDto`).

#### [NEW] `src/modules/cost-center/cost-center.module.ts` & [MODIFY] `src/app.module.ts`
Importar `TenantConnectionModule` no `CostCenterModule` e registrar `CostCenterModule` no `AppModule`.

---

### Testes Automatizados (`src/modules/cost-center/`)

- `src/modules/cost-center/dto/get-cost-centers-query.dto.spec.ts`
- `src/modules/cost-center/cost-center.service.spec.ts`
- `src/modules/cost-center/cost-center.controller.spec.ts`

---

## Verification Plan

### Automated Tests
```bash
npx.cmd jest src/modules/cost-center/
npm.cmd run build
```

### Manual Verification
1. Executar `sync_permissions.sql` no PostgreSQL e confirmar que `tenant.cost-centers.view` aparece no editor de roles (`/integration/admin`) e no painel do cliente (`/integration/client`).
2. Testar `GET /api/v1/cost-centers` no Swagger (`/docs#/Cost Centers`) validando paginação, busca por `search`, filtro `situation` e cabeçalhos com `X-Request-Count: true`.
