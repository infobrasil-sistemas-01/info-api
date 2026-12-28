# Plano de Implementação: Cadastro/Edição de Produtos (`PRODUTOS`) e Preços por Loja (`ESTOQUE`)

## Goal Description

Implementar a gestão de produtos e preços no `ProductModule` (`src/modules/product/`) em dois fluxos desacoplados, mapeados fielmente à tela **Sistema Retaguarda - Produtos e Serviços** e aos DDLs das tabelas `PRODUTOS` e `ESTOQUE`, seguindo a nomenclatura original das colunas do banco Firebird:

1. **Cadastro e Edição Cadastral (`POST /api/v1/products` e `PATCH /api/v1/products/:id`):**
   - Opera **exclusivamente** na tabela `PRODUTOS` (dados cadastrais gerais, classificações, dimensões, composições de custo/compra e configurações gerais).
   - **`PRO_CODIGO` automático:** Gerado automaticamente no servidor (sem necessidade de envio no `POST`).
   - **`ESTOQUE` via Trigger:** Como o banco possui trigger que cria automaticamente uma linha na tabela `ESTOQUE` para cada loja ao inserir em `PRODUTOS`, o `POST /products` **não** grava nem altera `ESTOQUE`.
   - **`PRO_DESCFISCAL`:** Preenchido automaticamente com `PRO_DESCRICAO` (truncado em 300 caracteres) caso seja omitido no `POST`.
   - **Sem `DELETE`:** Não haverá endpoint `DELETE /products/:id`; a inativação é feita via `PATCH /products/:id` com `PRO_SITUACAO = 'I'`.

2. **Preços por Loja (`PATCH /api/v1/products/:id/prices`):**
   - Endpoint dedicado exclusivamente à atualização de preços, descontos, promoções, comissões, limites de preço, localização física e tributação de venda na tabela `ESTOQUE`, recebendo um **array de configurações por loja (`LOJ_CODIGO`)**.
   - **Bloqueio total de saldos/quantidades de estoque:** Colunas de saldo e movimentação (`EST_ATUAL`, `EST_APOIO`, `EST_FISICO`, `EST_AVARIA`, `EST_USADO`, `EST_PEDIDO`, `EST_ASS`, `EST_RESERVA`, `EST_CONTAGEM`, `EST_CONGELADO`, `EST_EXTERNO`, `EST_MOSTRUARIO`, `EST_TRANSITO`, `EST_FORNECEDOR`) são **explicitamente excluídas** dos DTOs e nunca gravadas/alteradas.

3. **Permissões RBAC & Formulário de Solicitação:**
   - As permissões `tenant.products.create` e `tenant.products.update` já existem no catálogo (`permissions.catalog.ts`), `seed_admin_permissions.sql` e `sync_permissions.sql`.
   - Habilitar `create: true` e `update: true` para `Produtos` em `src/modules/integration-request/templates/form.html`.

---

## User Review Required

> [!IMPORTANT]
> **Confirmação rápida sobre o generator de `PRO_CODIGO`:**
> Para gerar `PRO_CODIGO` automaticamente no `POST /products`, assumiremos `GEN_ID(GEN_CODIGOPRO, 1)` (padrão dos demais módulos como `GEN_CODIGOMAR` em marcas). Caso o generator de `PRODUTOS` no Firebird tenha outro nome ou use `MAX(CAST(PRO_CODIGO AS INTEGER)) + 1` / preenchimento com zeros à esquerda, informe antes ou durante a aprovação.

> [!NOTE]
> **Separação Estrita entre Cadastro (`PRODUTOS`) e Preços (`ESTOQUE`):**
> - `POST /products` e `PATCH /products/:id` gravam **apenas** em `PRODUTOS`.
> - `PATCH /products/:id/prices` grava **apenas** colunas de preço/comercial/fiscal em `ESTOQUE` por `LOJ_CODIGO`, sem tocar em saldos de estoque.

---

## Proposed Changes

### Formulário de Solicitação

#### [MODIFY] `src/modules/integration-request/templates/form.html`
Habilitar `create` e `update` para o módulo `Produtos` em `moduleConfig`:

```javascript
Produtos: { read: true, create: true, update: true, delete: false },
```

---

### Módulo Product (`src/modules/product/`)

#### [NEW] `src/modules/product/dto/create-product.dto.ts`
Schema Zod (`CreateProductSchema`) + `CreateProductDto extends ZodDto(CreateProductSchema)` contendo **apenas colunas de `PRODUTOS`**, organizadas conforme a tela do Retaguarda:

1. **Dados Cadastrais (`PRODUTOS`):**
   - Obrigatórios (com defaults alinhados ao DDL quando aplicável):
     - `PRO_DESCRICAO` (`string` min 1, max 300)
     - `PRO_DESCFISCAL` (`string` max 300, opcional — preenchido automaticamente com `PRO_DESCRICAO.slice(0, 300)` quando omitido)
     - `GRU_CODIGO` (`number` int)
     - `MAR_CODIGO` (`number` int, default `1`)
     - `CRE_CODIGO` (`number` int, default `0`)
   - Identificação, classificação, dimensões e flags cadastrais:
     - `PRO_UNIDADE` (`max(3)`, default `'UN'`), `PRO_CODIGOBAR` (`max(30)`), `PRO_EAN` (`max(14)`), `PRO_REF` (`max(30)`), `PRO_EPS` (`max(60)`), `PRO_TAM` (`max(20)`), `PRO_COR` (`max(100)`), `COR_CODIGO`, `PRO_EMBALAGEM`, `PRO_VOLUMES`, `PRO_GRADE` (`'S'|'N'`), `PRO_SITUACAO` (`'A'|'I'`, default `'A'`), `PRO_TIPO` (`max(1)`, default `'P'`), `PRO_TIPOITEM` (`max(2)`, default `'00'`), `END_CODIGO`, `GEN_CODIGO` (default `94`), `PRO_NCM` (`max(12)`), `PRO_TABELA` (`max(1)`, default `'S'`), `PAT_CODIGO`, `PRO_CONCENTRACAO` (`max(60)`), `PRO_APLICACAO` (`max(200)`), `PRO_OBS` (`max(200)`), `PRO_ESPECIFICACAO` (`max(3000)`), `PRO_INFADICIONAIS` (`max(300)`), `PRO_PESO` (default `0`), `PRO_PESOLIQUIDO`, `PRO_ALTURA`, `PRO_LARGURA`, `PRO_COMPRIMENTO`, `PRO_CUBAGEM`, `PRO_FRACIONADO`, `PRO_KIT`, `PRO_BALANCA`, `PRO_MONTAGEM`, `PRO_ECOMMERCE`, `PRO_ATIVOCOMPRAR`, `PRO_GARANTIAESTENDIDA`, `PRO_PRAZOGARANTIA`, `PRO_IAT`, `PRO_IPPT`, `PRO_ROTATIVIDADE`, `PRO_SEGMENTO`, `FAB_CODIGO`, `PRO_LINK`.
2. **Composições de Preços e Custos (`PRODUTOS`):**
   - `PRO_PRCCOMPRA`, `PRO_PRCCOMPRAANT`, `PRO_PRCCOMPRABRUTO`, `PRO_PRCCOMPRAFISCAL`, `PRO_PRCCOMPRALIQUIDO`, `PRO_PRCTRANSFERENCIA`, `PRO_CUSTOFISCAL`, `PRO_PRCCUSTO`, `PRO_PRCVENDALUCROZERO`, `PRO_ICMS`, `PRO_IPI`, `PRO_REDUCAOICMS`, `PRO_ICMSST`, `PRO_MAVISTA`, `PRO_MAPRAZO`, `PRO_MARKUPMULTIPLICADOR`, `PRO_MARKUPMULTIPLICADOR2`.

#### [NEW] `src/modules/product/dto/update-product.dto.ts`
`UpdateProductSchema = CreateProductSchema.partial()` + `UpdateProductDto extends ZodDto(UpdateProductSchema)`. Permite atualização parcial de dados cadastrais e inativação via `{ "PRO_SITUACAO": "I" }`.

#### [NEW] `src/modules/product/dto/update-product-prices.dto.ts`
Schema Zod (`UpdateProductPricesSchema`) + `UpdateProductPricesDto extends ZodDto(UpdateProductPricesSchema)` para `PATCH /api/v1/products/:id/prices`:

- Payload:
  - `PRECOS`: array não-vazio (`min(1)`) de itens por loja (`ProductStorePriceItemSchema`):
    - `LOJ_CODIGO` (`number` int positivo — em contexto `H2M`, validado/restrito ao `storeId` do token)
    - **Tabelas 1..12 (`ESTOQUE`):** `PRO_PRECO1`..`PRO_PRECO12`, `PRO_PRECOP1`..`PRO_PRECOP12`, `PRO_DESCONTO1`..`PRO_DESCONTO12`, `PRO_PERCDESC1`..`PRO_PERCDESC12`, `PRO_COMISSAO1`..`PRO_COMISSAO12`, `EST_QTDINI1`..`EST_QTDINI12`, `EST_QTDFIN1`..`EST_QTDFIN12`, `PRO_PERCACRESC1`..`PRO_PERCACRESC4`, `PRO_PRECOANT1`..`PRO_PRECOANT4`
    - **Limites de Preço, Comissão e Localização Física:** `PRO_PRECOMINIMO`, `PRO_PRCMEDIO`, `PRO_COMISSAO`, `PRO_RUA`, `PRO_ENDERECO`
    - **Período Promocional:** `EST_DTINIPROMOCAO`, `EST_DTFINPROMOCAO`, `EST_HRINIPROMOCAO`, `EST_HRFINPROMOCAO`, `PRO_MODELOPROMOCIONAL`
    - **Fiscais / Reforma Tributária (`ESTOQUE`):** `COF_CODIGO`, `PIS_CODIGO`, `IPI_COD_ENT`, `IPI_COD_SAI`, `PIS_CODIGOENT`, `COF_CODIGOENT`, `CAP_CODIGO`, `ICM_CODIGO`, `PRO_IMPOSTO`, `NAF_CFOP`, `NAF_CFOPENT`, `PRO_EMITEFISCO`, `PRO_PERCIPI`, `PRO_FCP`, `PRO_PERCMVA`, `TCS_CODIGO`, `EST_ADREMCBS`, `EST_ADREMIBS`, `EST_PERCIS`, `EST_PERCIBSMUN`, `EST_PERCIBSUF`, `EST_PERCCBS`, `EST_PERCIBSSN`, `EST_PERCCBSSN`
  - *(Bloqueio estrito: nenhum campo de saldo/movimentação de estoque entra no schema ou na whitelist SQL).*

#### [MODIFY] `src/modules/product/dto/product-response.dto.ts`
Adicionar DTOs de resposta para `POST /products`, `PATCH /products/:id` e `PATCH /products/:id/prices`, refletindo os campos cadastrais de `PRODUTOS` e os preços atualizados por loja em `ESTOQUE`.

#### [MODIFY] `src/modules/product/product.service.ts`
1. Definir whitelists explícitas: `WRITABLE_PRODUCT_COLUMNS` (`PRODUTOS`) e `WRITABLE_STOCK_PRICE_COLUMNS` (`ESTOQUE` — **sem nenhuma coluna de saldo de estoque**).
2. `create(credentialsId, operatorId, dto)`:
   - Gera `PRO_CODIGO` via `SELECT GEN_ID(GEN_CODIGOPRO, 1) AS ID FROM RDB$DATABASE` (convertido para string).
   - Preenche `PRO_DESCFISCAL = dto.PRO_DESCFISCAL ?? dto.PRO_DESCRICAO.slice(0, 300)` e defaults de data/hora (`America/Sao_Paulo`: `PRO_DATACADASTRO`, `PRO_DATAALTERACAO`, `PRO_HORA`, `USU_CODIGO`).
   - Executa `INSERT INTO PRODUTOS (...) VALUES (...)` em transação atômica (a trigger do banco cria automaticamente as linhas iniciais em `ESTOQUE` para cada loja).
   - Retorna o produto criado.
3. `update(credentialsId, operatorId, id, dto)`:
   - Valida existência de `PRO_CODIGO = id` em `PRODUTOS` (`NotFoundException` se não existir).
   - Atualiza apenas as colunas de `PRODUTOS` presentes no payload + `PRO_DATAALTERACAO` e `USU_CODIGO`.
   - Retorna o produto atualizado.
4. `updatePrices(credentialsId, storeId, operatorId, id, dto)`:
   - Valida existência de `PRO_CODIGO = id` em `PRODUTOS` (`NotFoundException` se não existir).
   - Em transação atômica Firebird, para cada item de `dto.PRECOS`:
     - Em contexto `H2M`, garante que `LOJ_CODIGO` corresponda ao `storeId` do token (`ForbiddenException` caso tente alterar outra loja).
     - Verifica se existe registro em `ESTOQUE` para `(PRO_CODIGO, LOJ_CODIGO)`; se não existir, lança `NotFoundException` informando que a loja não possui registro de estoque para o produto (ou verifica antes do update).
     - Executa `UPDATE ESTOQUE SET ..., EST_DTALTERACAO = ?, USU_CODIGO = ? WHERE PRO_CODIGO = ? AND LOJ_CODIGO = ?` usando apenas `WRITABLE_STOCK_PRICE_COLUMNS`.
   - Retorna o resumo das lojas atualizadas / dados do produto com os preços atualizados.

#### [MODIFY] `src/modules/product/product.controller.ts`
Adicionar as rotas protegidas por `JwtAuthGuard` e `PermissionsGuard`:
- `@Post()` com `@RequirePermissions({ allOf: ['tenant.products.create'] })` → `create`
- `@Patch(':id')` com `@RequirePermissions({ allOf: ['tenant.products.update'] })` → `update`
- `@Patch(':id/prices')` com `@RequirePermissions({ allOf: ['tenant.products.update'] })` → `updatePrices`
- Manter sem rota `@Delete()`.

---

### Testes Automatizados (`src/modules/product/`)

#### [NEW] `src/modules/product/dto/product-mutation.dto.spec.ts`
Testes com `test.each` validando `CreateProductSchema`, `UpdateProductSchema` e `UpdateProductPricesSchema`, garantindo fallback de `PRO_DESCFISCAL`, validação de array `PRECOS` não-vazio e rejeição/ausência de campos de saldo de estoque.

#### [MODIFY] `src/modules/product/product.service.spec.ts`
Testes unitários para `create` (geração automática de `PRO_CODIGO` sem tocar em `ESTOQUE`), `update` (`NotFoundException`, inativação com `PRO_SITUACAO = 'I'`) e `updatePrices` (atualização por loja em transação atômica, bloqueio de saldo de estoque, `NotFoundException` quando produto/loja não existe).

#### [MODIFY] `src/modules/product/product.controller.spec.ts`
Testes para `POST /products`, `PATCH /products/:id` e `PATCH /products/:id/prices` com override de guards e verificação de isolamento `H2M` vs `M2M`.

---

## Verification Plan

### Automated Tests
```bash
npx.cmd jest src/modules/product/
npm.cmd run build
```

### Manual Verification
1. Conferir os novos endpoints no Swagger (`/docs#/Product`) e verificar no formulário de solicitação (`/integration/form`) que `Produtos` permite marcar `Criar` e `Editar`.
2. Testar `POST /api/v1/products`, `PATCH /api/v1/products/:id` e `PATCH /api/v1/products/:id/prices` em um banco Firebird de teste, confirmando que a trigger cria `ESTOQUE` no cadastro, que os preços por loja são atualizados corretamente e que os saldos de estoque permanecem intactos.
