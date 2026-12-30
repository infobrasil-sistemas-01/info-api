# Plano de Implementação: Filtro por Centro de Custo e Campos Estendidos no Contas a Pagar

## Goal Description

Aprimorar a consulta de leitura de **Contas a Pagar** (`GET /api/v1/account-payable` e `GET /api/v1/account-payable/id/:id`) no `AccountPayableModule` (`src/modules/account-payable/`) para atender à conferência de boletos e impostos por loja, centro de custo e período:

1. **Novos Filtros na Listagem (`GET /api/v1/account-payable`):**
   - `costCenterId` (`CP.CEN_CODIGO = ?`): filtro unitário por centro de custo (no mesmo padrão de `storeId`).
   - `paymentStartDate` e `paymentEndDate` (`CP.PAG_DATAPAG BETWEEN ? AND ?`): filtro opcional por período de pagamento, mantendo `startDate` e `endDate` para o período de vencimento (`CP.PAG_DATAVENC BETWEEN ? AND ?`).
2. **Novos Campos Retornados na Listagem (`AccountPayableSummaryResponseDto`):**
   - Além de `PAG_NUMERO`, `CRE_CODIGO`, `CRE_NOME`, `PAG_VALOR`, `PAG_SITUACAO` e `PAG_DATAVENC`, retornar:
     - `CEN_CODIGO` e `CEN_DESCRICAO` (via `LEFT JOIN CENTROS CC ON CP.CEN_CODIGO = CC.CEN_CODIGO`)
     - `PAG_TITULO`, `PAG_DOCUMENTO` e `PAG_NF`
     - `PAG_DATAPAG`

---

## User Review Required

> [!NOTE]
> **Retrocompatibilidade e `LEFT JOIN CENTROS`:**
> - Utilizar `LEFT JOIN CENTROS CC ON CP.CEN_CODIGO = CC.CEN_CODIGO` garante que títulos sem centro de custo (`CEN_CODIGO IS NULL`) continuem aparecendo normalmente quando `costCenterId` não for informado.
> - Como `AccountPayableDetailResponseDto` estende `AccountPayableSummaryResponseDto`, o endpoint `GET /api/v1/account-payable/id/:id` também passará a incluir `CEN_DESCRICAO`, `PAG_TITULO` e `PAG_NF` via `LEFT JOIN CENTROS`.

---

## Proposed Changes

### DTOs (`src/modules/account-payable/dto/`)

#### [MODIFY] `src/modules/account-payable/dto/account-payable-query.dto.ts`
Adicionar os novos parâmetros opcionais ao `AccountPayableQuerySchema` e `AccountPayableQueryDto`:
- `costCenterId`: `z.coerce.number().int().optional()` (`@ApiPropertyOptional({ description: 'Código do centro de custo (CEN_CODIGO)' })`)
- `paymentStartDate`: `z.string().optional()` (`@ApiPropertyOptional({ description: 'Data de pagamento inicial (YYYY-MM-DD)' })`)
- `paymentEndDate`: `z.string().optional()` (`@ApiPropertyOptional({ description: 'Data de pagamento final (YYYY-MM-DD)' })`)

#### [MODIFY] `src/modules/account-payable/dto/account-payable-response.dto.ts`
Adicionar em `AccountPayableSummaryResponseDto`:
- `CEN_CODIGO?: number | null`
- `CEN_DESCRICAO?: string | null`
- `PAG_TITULO?: string | null`
- `PAG_DOCUMENTO?: string | null`
- `PAG_NF?: string | null`
- `PAG_DATAPAG?: string | null`

---

### Service e Controller (`src/modules/account-payable/`)

#### [MODIFY] `src/modules/account-payable/account-payable.service.ts`
1. Atualizar `get(credentialsId, page, pageSize, storeId, supplierId, situation, startDate, endDate, costCenterId, paymentStartDate, paymentEndDate)`:
   - Incluir `LEFT JOIN CENTROS CC ON CP.CEN_CODIGO = CC.CEN_CODIGO`.
   - Selecionar na query:
     ```sql
     SELECT FIRST ? SKIP ?
       CP.PAG_NUMERO,
       CP.PAG_TITULO,
       CP.PAG_DOCUMENTO,
       CP.PAG_NF,
       CP.CEN_CODIGO,
       CC.CEN_DESCRICAO,
       CP.CRE_CODIGO,
       C.CRE_NOME,
       CAST(CP.PAG_VALOR AS NUMERIC(15,2)) as PAG_VALOR,
       CP.PAG_SITUACAO,
       CP.PAG_DATAVENC,
       CP.PAG_DATAPAG
     FROM contaspagar CP
     INNER JOIN credores C ON CP.CRE_CODIGO = C.CRE_CODIGO
     LEFT JOIN centros CC ON CP.CEN_CODIGO = CC.CEN_CODIGO
     WHERE 1=1
     ```
   - Aplicar filtro `AND CP.CEN_CODIGO = ?` quando `costCenterId !== undefined`.
   - Aplicar filtro `AND CP.PAG_DATAPAG BETWEEN ? AND ?` quando `paymentStartDate && paymentEndDate` forem informados (lançando `BadRequestException` se apenas um dos dois for informado).
2. Atualizar `getById(credentialsId, id)`:
   - Adicionar `LEFT JOIN centros CC ON CP.CEN_CODIGO = CC.CEN_CODIGO` e selecionar `CC.CEN_DESCRICAO`, `CP.PAG_TITULO`, `CP.PAG_NF` para manter consistência com `AccountPayableDetailResponseDto`.

#### [MODIFY] `src/modules/account-payable/account-payable.controller.ts`
Repassar `query.costCenterId`, `query.paymentStartDate` e `query.paymentEndDate` para `this.accountPayableService.get(...)`.

---

### Testes Automatizados (`src/modules/account-payable/`)

#### [MODIFY] `src/modules/account-payable/dto/account-payable-query.dto.spec.ts`
Validar `costCenterId`, `paymentStartDate` e `paymentEndDate`.

#### [MODIFY] `src/modules/account-payable/account-payable.service.spec.ts`
Testar filtro por `costCenterId`, filtro por `paymentStartDate`/`paymentEndDate`, erro 400 quando apenas uma das datas de pagamento é enviada e presença de `LEFT JOIN centros CC` e novos campos no `SELECT`.

#### [MODIFY] `src/modules/account-payable/account-payable.controller.spec.ts`
Validar o repasse dos novos parâmetros de query no `getAccountPayable`.

---

## Verification Plan

### Automated Tests
```bash
npx.cmd jest src/modules/account-payable/
npm.cmd run build
```

### Manual Verification
1. Conferir os novos filtros (`costCenterId`, `paymentStartDate`, `paymentEndDate`) e o schema de resposta atualizado no Swagger (`/docs#/Account Payable`).
2. Consultar `GET /api/v1/account-payable?storeId=1&costCenterId=...&startDate=...&endDate=...` em base Firebird de teste validando o retorno de `CEN_CODIGO`, `CEN_DESCRICAO`, `PAG_NUMERO`, `PAG_TITULO`, `PAG_DOCUMENTO`, `PAG_NF`, `CRE_CODIGO`, `CRE_NOME`, `PAG_VALOR`, `PAG_DATAVENC`, `PAG_SITUACAO` e `PAG_DATAPAG`.
