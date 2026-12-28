# Plano de Implementação: Solicitação de Expansão de Escopo (`SCOPE_EXPANSION`)

## Goal Description

Criar um novo tipo de solicitação na plataforma — **Expansão de Escopo (`SCOPE_EXPANSION`)** — voltado para usuários já ativos que desejam acesso a módulos/ações atualmente bloqueados no seu perfil.

- **Painel do Cliente (`/integration/client`):** Na aba **Minhas Permissões**, disponibilizar a opção **"Solicitar Expansão de Escopo"**, exibindo apenas os recursos/ações que o usuário ainda **não** possui (marcando os já liberados), permitindo enviar os escopos desejados e uma justificativa, além de acompanhar o histórico/status das suas solicitações.
- **Backend (`IntegrationRequest`):** Estender o modelo `IntegrationRequest` no Prisma com `requestType` (`NEW_ACCESS` | `SCOPE_EXPANSION`), `requesterUserId` e `requesterUsername`. Como o usuário já está autenticado no painel do cliente, a solicitação entra diretamente com status `PENDING` (sem exigir confirmação de e-mail) e dispara notificação ao suporte.
- **Painel Admin (`/integration/admin`):** Exibir as solicitações de expansão de escopo normalmente na aba **Solicitações → Acessos** (junto às demais), porém com badge visual **"EXPANSÃO DE ESCOPO"**, destacando o **usuário solicitante** e os **escopos solicitados** diretamente no card.

---

## Open Questions

> [!WARNING]
> **Pontos para confirmar antes da execução:**
> 1. **Aprovação no Painel Admin (`APPROVED`):**
>    - Ao clicar em **Aprovar** em uma solicitação de `SCOPE_EXPANSION`, o sistema deve apenas atualizar o status para `APPROVED` e notificar o cliente por e-mail (para o admin ajustar o Cargo/Role manualmente, como já ocorre em `NEW_ACCESS`), **ou** deve tentar conceder automaticamente as permissões na `Role` do usuário? *(Recomendação: manter apenas atualização de status + notificação, pois `Roles` podem ser compartilhadas por múltiplos usuários/tenants e uma alteração automática na `Role` afetaria outros usuários).*
> 2. **Acesso no Painel do Cliente:**
>    - Qualquer usuário autenticado no painel do cliente (`JwtAuthGuard`, sem exigir permissão RBAC adicional) pode abrir uma solicitação de expansão de escopo, correto?
> 3. **Justificativa (`objective`):**
>    - Deseja tornar o campo de justificativa **opcional** ou **obrigatório** (ex: mínimo 5 caracteres) no formulário do painel do cliente? *(Proposta padrão: obrigatório com mínimo de 5 caracteres).*

---

## Proposed Changes

### Banco de Dados (`prisma/`)

#### [MODIFY] `prisma/schema.prisma`
Adicionar o enum `IntegrationRequestType` e os campos de vínculo no model `IntegrationRequest` e `User`:

```prisma
enum IntegrationRequestType {
  NEW_ACCESS
  SCOPE_EXPANSION
}

model IntegrationRequest {
  // ... campos existentes ...
  requestType       IntegrationRequestType @default(NEW_ACCESS) @map("request_type")
  requesterUserId   String?                @map("requester_user_id")
  requesterUsername String?                @map("requester_username")
  requesterUser     User?                  @relation(fields: [requesterUserId], references: [id], onDelete: SetNull)
}
```

Gerar migration Prisma (`npx prisma migrate dev --name add_scope_expansion_request_type`).

---

### Módulo Integration Request (`src/modules/integration-request/`)

#### [NEW] `src/modules/integration-request/dto/create-scope-expansion-request.dto.ts`
Schema Zod + `CreateScopeExpansionRequestDto`:
- `modules`: `z.array(z.string()).min(1, 'Selecione ao menos um módulo')`
- `scopes`: `z.array(z.object({ resource: z.string().max(100), actions: z.array(z.enum(['read', 'create', 'update', 'delete'])).min(1) })).min(1, 'Selecione ao menos um escopo')`
- `objective`: `z.string().trim().min(5).max(2000)`

#### [MODIFY] `src/modules/integration-request/integration-request.service.ts`
1. `createScopeExpansion(userId: string, dto: CreateScopeExpansionRequestDto)`:
   - Busca o usuário autenticado (`User` com `dbCredentials` e `role`) no `RegistryPrismaService`.
   - Preenche automaticamente `clientName` / `legalName` (via `dbCredentials.name` ou `user.user`), `database` (host/port/database de `dbCredentials`), `technicalContact` / `responsiblePerson` (`name: user.user`, `email: user.email || ''`, `phone: ''`).
   - Cria registro em `IntegrationRequest` com:
     - `requestType: 'SCOPE_EXPANSION'`
     - `requesterUserId: user.id`
     - `requesterUsername: user.user`
     - `status: 'PENDING'` (sem `AWAITING_CONFIRMATION`, pois já está autenticado)
   - Envia e-mail para o suporte (`sendToSupport`) destacando que é uma **Expansão de Escopo**, o **usuário solicitante** e os **escopos solicitados**.
2. `findMyScopeExpansions(userId: string)`:
   - Lista as solicitações de `SCOPE_EXPANSION` onde `requesterUserId = userId`, ordenadas por `createdAt desc`, para o cliente acompanhar no seu painel.
3. `findAll()`:
   - Incluir `requesterUser: { select: { id: true, user: true, email: true, role: { select: { name: true } } } }` na listagem do admin para exibir informações completas do solicitante.
4. `updateStatus(id, status, rejectionReason)`:
   - Adaptar o assunto/texto do e-mail quando `request.requestType === 'SCOPE_EXPANSION'` (mencionando "Expansão de Escopo" e enviando ao `requesterUser.email` ou `technicalContact.email` quando disponível).

#### [MODIFY] `src/modules/integration-request/integration-request.controller.ts`
Adicionar endpoints autenticados via `JwtAuthGuard`:
- `POST /integration/scope-expansion`: cria a solicitação de expansão para `req.authContext.userId`.
- `GET /integration/scope-expansion/mine`: retorna as solicitações de expansão do usuário autenticado.

---

### Painel do Cliente (`client.html` + `assets/client-core.js`)

#### [MODIFY] `src/modules/integration-request/templates/client.html`
Na aba `#tab-permissions` (**Minhas Permissões**):
- Adicionar botão **"Solicitar Expansão de Escopo"** no cabeçalho do card de Permissões.
- Adicionar card/modal com seletor interativo de **Módulo → Ações (`Visualizar`, `Criar`, `Editar`, `Excluir`)** usando o mesmo catálogo de recursos da API:
  - Recursos/ações que o usuário já possui são marcados como **"Já liberado"** (desabilitados para seleção).
  - Apenas recursos/ações bloqueados ficam disponíveis para marcar e adicionar à solicitação.
- Campo de justificativa (`objective`) e botão **"Enviar Solicitação"**.
- Seção **"Minhas Solicitações de Expansão"** listando status (`PENDENTE`, `APROVADO`, `RECUSADO` + motivo) e escopos pedidos.

#### [MODIFY] `src/modules/integration-request/templates/assets/client-core.js`
- Armazenar `currentUser` em estado para comparar `user.permissions` contra os escopos do catálogo.
- Mapear corretamente `resource -> prefixo RBAC` (ex.: `Produtos` -> `tenant.products`, `Contas a Receber` -> `tenant.account-receivable`, `Contas a Pagar` -> `tenant.account-payable`, `Propostas` -> `tenant.proposals`, etc., com `read` -> `view`).
- Implementar `loadMyScopeExpansions()` e `submitScopeExpansion(event)`.

---

### Painel Admin (`assets/admin-components.js`)

#### [MODIFY] `src/modules/integration-request/templates/assets/admin-components.js`
Atualizar `Components.RequestCard(req)`:
- Exibir badge **"EXPANSÃO DE ESCOPO"** quando `req.requestType === 'SCOPE_EXPANSION'` (ao lado do status).
- Para `SCOPE_EXPANSION`:
  - Exibir bloco em destaque **"USUÁRIO SOLICITANTE"** (`req.requesterUsername`, e-mail e cargo atual se disponíveis) e **"ESCOPOS SOLICITADOS"** (tags visíveis diretamente no card, sem precisar expandir o accordion).
  - Manter os botões padrão **Aprovar**, **Recusar** (com motivo) e **Excluir**.

---

## Verification Plan

### Automated Tests
```bash
npx.cmd jest src/modules/integration-request/
npm.cmd run build
```

### Manual Verification
1. Acessar `/integration/client`, ir em **Minhas Permissões**, clicar em **Solicitar Expansão de Escopo**, verificar que permissões já possuídas aparecem como liberadas e enviar um pedido para um recurso bloqueado.
2. Acessar `/integration/admin` → **Solicitações → Acessos**, confirmar que a solicitação aparece normalmente com badge **EXPANSÃO DE ESCOPO**, **Usuário Solicitante** e **Escopos Solicitados** em destaque, e testar aprovação/recusa.
