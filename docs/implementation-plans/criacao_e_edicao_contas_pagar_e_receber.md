# Plano de Implementação: Criação e Edição de Contas a Receber (`CONTASRECEBER`) e Contas a Pagar (`CONTASPAGAR`)

## Goal Description

Implementar os endpoints de criação (`POST`) e edição (`PATCH`, sem `DELETE`) dos principais campos de **Contas a Receber** (`/api/v1/account-receivable`) e **Contas a Pagar** (`/api/v1/account-payable`), seguindo rigorosamente os DDLs das tabelas `CONTASRECEBER` e `CONTASPAGAR`, os padrões de transação atômica Firebird, isolamento `H2M`/`M2M` por `LOJ_CODIGO`, documentação Swagger e RBAC.

**Permissões RBAC & Formulário:**
- As permissões `tenant.account-receivable.create`, `tenant.account-receivable.update`, `tenant.account-payable.create` e `tenant.account-payable.update` já existem em `src/infra/rbac/catalog/permissions.catalog.ts` e `prisma/sync_permissions.sql`.
- Habilitar `create: true` e `update: true` para `'Contas a Receber'` e `'Contas a Pagar'` em `src/modules/integration-request/templates/form.html`.

---

## User Review Required

> [!NOTE]
> **Nomenclatura Original do Banco:**
> Seguindo o padrão adotado em `ProposalModule`, `ClientModule` e `ProductModule`, todos os DTOs de entrada e saída utilizam exatamente os nomes das colunas dos DDLs (`REC_DOC`, `CLI_CODIGO`, `REC_VALOR`, `PAG_VALOR`, `CRE_CODIGO`, `PAG_DATAVENC`, etc.).

---

## Open Questions

> [!WARNING]
> **Pontos para confirmar antes da execução:**
> 1. **Generators no Firebird:**
>    - Estamos assumindo `GEN_NUMEROREC` para `CONTASRECEBER.REC_NUMERO` e `GEN_NUMEROPAG` para `CONTASPAGAR.PAG_NUMERO`. Caso os nomes no banco sejam diferentes, informe os nomes exatos.
> 2. **Edição de títulos liquidados (`REC_SITUACAO = 'L'` / `PAG_SITUACAO = 'L'`):**
>    - No `PATCH`, devemos permitir atualizar normalmente títulos em qualquer situação (inclusive `L`) ou bloquear edição quando já estiverem liquidados? *(Proposta padrão: permitir atualização normalmente, salvo restrição de trigger do banco).*
> 3. **Defaults automáticos na criação (`POST`):**
>    - Em `CONTASRECEBER`: preencher `REC_DATALANC` com a data atual (`America/Sao_Paulo`) quando omitido, e inicializar `REC_VALORORIG = REC_VALOR` e `REC_DATAVENCORIG = REC_DATAVENC` quando omitidos?
>    - Em `CONTASPAGAR`: preencher `PAG_DATAMOV` e `PAG_DATACOMPETENCIA` com a data atual quando omitidos, e calcular `PAG_TOTAL = PAG_VALOR + (PAG_VALORACRESCIMO ?? 0) + (PAG_VALORMULTA ?? 0) - (PAG_VRDESCACRESC ?? 0)` quando `PAG_TOTAL` for omitido?
> 4. **Exclusão (`DELETE`):**
>    - Como solicitado apenas criação e edição, não criaremos endpoints `DELETE` (mantendo `delete: false` no `form.html`). Confirma?

---

## Proposed Changes

### Formulário de Solicitação de Integração

#### [MODIFY] `src/modules/integration-request/templates/form.html`
Habilitar `create` e `update` para `'Contas a Receber'` e `'Contas a Pagar'` em `moduleConfig`:

```javascript
'Contas a Receber': {
  read: true,
  create: true,
  update: true,
  delete: false,
},
'Contas a Pagar': {
  read: true,
  create: true,
  update: true,
  delete: false,
},
```

---

### Módulo Account Receivable (`src/modules/account-receivable/`)

#### [NEW] `src/modules/account-receivable/dto/create-account-receivable.dto.ts`
Schema Zod (`CreateAccountReceivableSchema`) + `CreateAccountReceivableDto extends ZodDto(CreateAccountReceivableSchema)` com os principais campos de `CONTASRECEBER`:

- **Obrigatórios (com defaults do DDL quando aplicável):**
  - `REC_DOC` (`string` min 1, max 30)
  - `CLI_CODIGO` (`number` int positivo)
  - `REC_DATAVENC` (`YYYY-MM-DD`)
  - `REC_VALOR` (`number` non-negative)
  - `FPG_CODIGO` (`number` int, default `5`)
  - `LOJ_CODIGO` (`number` int, default `1` — forçado ao `storeId` do token em `H2M`)
  - `REC_SITUACAO` (`'A' | 'L' | 'C'`, default `'A'`)
  - `REC_DATALANC` (`YYYY-MM-DD`, opcional — default data atual)
- **Principais campos opcionais:**
  - Relacionamentos e classificação: `VEN_NUMERO`, `PRE_CODIGO`, `FUN_CODIGO`, `DES_CODIGO`, `MTC_CODIGO`, `EVC_CODIGO`, `PCC_CODIGODVP`, `PCC_CODIGOCDP`
  - Banco / Caixa / Pagamento: `BAN_CONTA` (`max(12)`), `CBA_CONTA` (`max(12)`), `REC_DATAPAG`, `REC_VALORPAGO`, `REC_PORCONTA`, `REC_VALORMULTA`, `REC_VALORDESC`, `REC_VALORJUROS`, `REC_JUROS`, `REC_VALORTARIFA`, `REC_PERCDESCFINANCEIRO`, `REC_VALORORIG`, `REC_DATAVENCORIG`
  - Documento / Origem / Integração: `REC_TIPODOC` (`max(1)`), `REC_DOCORIGEM` (`max(1)`, default `'1'`), `REC_TIPOMOV` (`max(1)`), `REC_NUMNF`, `REC_NUMPEDEXT` (`max(30)`), `REC_NUMOSEXT` (`max(30)`), `REC_MESREF` (`max(7)`), `REC_LOTE`, `REC_CHEQUE` (`max(15)`), `REC_DATAEMISSAOCHQ`, `REC_CARTAO` (`max(150)`), `REC_RESUMOCARTAO` (`max(150)`)
  - Cobrança / Boleto / PIX: `REC_NOSSONUMBANCOBOLETO` (`max(25)`), `REC_QRCODEPIX` (`max(1000)`), `REC_IDCOBRANCA` (`max(100)`), `REC_URLFATURA` (`max(500)`), `REC_URLDOWNLOAD` (`max(500)`)
  - Flags e observações: `REC_ANTECIPADO` (`'S'|'N'`), `REC_PROTESTO` (`'S'|'N'`), `REC_INCOBRAVEL` (`'S'|'N'`), `REC_COBRANCATERCEIROS` (`'S'|'N'`), `REC_OBSERVACOES` (`max(1000)`).

#### [NEW] `src/modules/account-receivable/dto/update-account-receivable.dto.ts`
`UpdateAccountReceivableSchema` (derivado de `BaseAccountReceivableSchema.partial().strict()`, sem defaults injetados no `PATCH`) + `UpdateAccountReceivableDto`.

#### [MODIFY] `src/modules/account-receivable/account-receivable.service.ts`
- `create(credentialsId, tokenStoreId, authType, usuCodigo, dto)`:
  - Em `H2M`, força/valida `LOJ_CODIGO` com o `storeId` do token (`ForbiddenException` se informar outra loja).
  - Em transação atômica Firebird (`startTransaction` / `commit` / `rollback`):
    - Gera `REC_NUMERO` via `GEN_ID(GEN_NUMEROREC, 1)`.
    - Preenche `REC_DATALANC`, `REC_HORA`, `REC_DATAALTERACAO`, `USU_CODIGO`, `REC_VALORORIG`, `REC_DATAVENCORIG`.
    - Executa `INSERT INTO CONTASRECEBER (...) VALUES (...)` usando whitelist explícita (`WRITABLE_RECEIVABLE_COLUMNS`).
    - Retorna o registro criado.
- `update(credentialsId, tokenStoreId, authType, usuCodigo, id, dto)`:
  - Valida existência de `REC_NUMERO = id` (`NotFoundException` se não existir) e verifica `LOJ_CODIGO` em `H2M` (`ForbiddenException` se pertencer a outra loja).
  - Atualiza os campos enviados + `REC_DATAALTERACAO` + `REC_HORA` + `USU_CODIGO`.
  - Retorna o registro atualizado.

#### [MODIFY] `src/modules/account-receivable/account-receivable.controller.ts`
- `@Post()` com `@RequirePermissions({ allOf: ['tenant.account-receivable.create'] })`
- `@Patch(':id')` com `@RequirePermissions({ allOf: ['tenant.account-receivable.update'] })`

---

### Módulo Account Payable (`src/modules/account-payable/`)

#### [NEW] `src/modules/account-payable/dto/create-account-payable.dto.ts`
Schema Zod (`CreateAccountPayableSchema`) + `CreateAccountPayableDto extends ZodDto(CreateAccountPayableSchema)` com os principais campos de `CONTASPAGAR`:

- **Obrigatórios (com defaults do DDL quando aplicável):**
  - `CRE_CODIGO` (`number` int positivo)
  - `PAG_VALOR` (`number` non-negative)
  - `PAG_DATAVENC` (`YYYY-MM-DD`)
  - `FPG_CODIGO` (`number` int, default `5`)
  - `LOJ_CODIGO` (`number` int, default `1` — forçado/validado em `H2M`)
  - `PAG_SITUACAO` (`'A' | 'L' | 'C'`, default `'A'`)
  - `PAG_DATAMOV` (`YYYY-MM-DD`, opcional — default data atual)
  - `PAG_TOTAL` (`number` non-negative, opcional — calculado automaticamente quando omitido)
- **Principais campos opcionais:**
  - Classificação e vínculos: `CEN_CODIGO`, `PED_NUMERO`, `ODS_NUMERO`, `EVC_CODIGO`, `PCC_CODIGODVP`, `PCC_CODIGOCDP`, `BEM_NUMERO`, `BEN_CODIGO`
  - Documentos e descrição: `PAG_DOCUMENTO` (`max(30)`), `PAG_TITULO` (`max(30)`), `PAG_NF` (`max(15)`), `PAG_TIPODOC` (`max(1)`, default `'F'`), `PAG_HISTORICO` (`max(60)`), `PAG_OBS` (`max(500)`), `PAG_LOTE`
  - Valores, datas e pagamento: `BAN_CONTA` (`max(12)`), `PAG_DATAPAG`, `PAG_DATACOMPETENCIA`, `PAG_PORCONTA`, `PAG_VALORTESOURARIA`, `PAG_VALORBANCO`, `PAG_VALORTESOURARIACHEQUE`, `PAG_VRDESCACRESC`, `PAG_VALORACRESCIMO`, `PAG_VALORMULTA`, `PAG_CHEQUE` (`max(15)`), `PAG_PENDENCIA` (`'S'|'N'`), `PAG_PROVISAOCONTABIL` (`'S'|'N'`).

#### [NEW] `src/modules/account-payable/dto/update-account-payable.dto.ts`
`UpdateAccountPayableSchema` (derivado de `BaseAccountPayableSchema.partial().strict()`) + `UpdateAccountPayableDto`.

#### [MODIFY] `src/modules/account-payable/account-payable.service.ts`
- `create(credentialsId, tokenStoreId, authType, usuCodigo, dto)`:
  - Em `H2M`, força/valida `LOJ_CODIGO` com o `storeId` do token.
  - Em transação atômica Firebird:
    - Gera `PAG_NUMERO` via `GEN_ID(GEN_NUMEROPAG, 1)`.
    - Preenche `PAG_DATAMOV`, `PAG_DATACOMPETENCIA`, `PAG_HORA`, `PAG_DATAALTERACAO`, `USU_CODIGO` e `PAG_TOTAL`.
    - Executa `INSERT INTO CONTASPAGAR (...) VALUES (...)` usando whitelist explícita (`WRITABLE_PAYABLE_COLUMNS`).
    - Retorna o registro criado.
- `update(credentialsId, tokenStoreId, authType, usuCodigo, id, dto)`:
  - Valida existência de `PAG_NUMERO = id` (`NotFoundException`) e verifica `LOJ_CODIGO` em `H2M` (`ForbiddenException`).
  - Atualiza os campos enviados + `PAG_DATAALTERACAO` + `PAG_HORA` + `USU_CODIGO`.
  - Retorna o registro atualizado.

#### [MODIFY] `src/modules/account-payable/account-payable.controller.ts`
- `@Post()` com `@RequirePermissions({ allOf: ['tenant.account-payable.create'] })`
- `@Patch(':id')` com `@RequirePermissions({ allOf: ['tenant.account-payable.update'] })`

---

### Testes Automatizados

- `src/modules/account-receivable/dto/account-receivable-mutation.dto.spec.ts`
- `src/modules/account-receivable/account-receivable.service.spec.ts`
- `src/modules/account-receivable/account-receivable.controller.spec.ts`
- `src/modules/account-payable/dto/account-payable-mutation.dto.spec.ts`
- `src/modules/account-payable/account-payable.service.spec.ts`
- `src/modules/account-payable/account-payable.controller.spec.ts`

---

## Verification Plan

### Automated Tests
```bash
npx.cmd jest src/modules/account-receivable/ src/modules/account-payable/
npm.cmd run build
```

### Manual Verification
1. Conferir os novos endpoints no Swagger (`/docs#/Account Receivable` e `/docs#/Account Payable`) e confirmar no `/integration/form` que `Contas a Receber` e `Contas a Pagar` permitem marcar `Criar` e `Editar`.
2. Testar `POST` e `PATCH` em ambos os módulos contra base Firebird de teste validando geração de IDs, defaults e isolamento por loja (`H2M`).
