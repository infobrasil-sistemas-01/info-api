import { SystemModuleKey } from 'src/modules/registry/system-modules/registry-system-modules.catalog';

export type PermissionDefinition = {
  key: string;
  descricao: string;
  module: SystemModuleKey;
};

export const PERMISSIONS = [
  // ========= USUÁRIOS E ROLES =========
  {
    key: 'core.user.create',
    descricao: 'Criar usuário/role',
    module: 'core',
  },
  {
    key: 'core.user.view',
    descricao: 'Visualizar usuários/roles',
    module: 'core',
  },
  {
    key: 'core.user.update',
    descricao: 'Atualizar usuário/role',
    module: 'core',
  },
  {
    key: 'core.user.delete',
    descricao: 'Deletar usuário/role',
    module: 'core',
  },
  // ========= TENANT =========
  {
    key: 'tenant.stores.view',
    descricao: 'Visualizar lojas do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.products.view',
    descricao: 'Visualizar produtos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.products.create',
    descricao: 'Criar produtos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.products.update',
    descricao: 'Atualizar produtos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.products.delete',
    descricao: 'Deletar produtos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.payment-methods.view',
    descricao: 'Visualizar meios de pagamento do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.payment-methods.create',
    descricao: 'Criar meios de pagamento do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.payment-methods.update',
    descricao: 'Atualizar meios de pagamento do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.payment-methods.delete',
    descricao: 'Deletar meios de pagamento do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.payment-plans.view',
    descricao: 'Visualizar planos de pagamento do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.payment-plans.create',
    descricao: 'Criar planos de pagamento do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.payment-plans.update',
    descricao: 'Atualizar planos de pagamento do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.payment-plans.delete',
    descricao: 'Deletar planos de pagamento do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.orders.view',
    descricao: 'Visualizar pedidos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.orders.create',
    descricao: 'Criar pedidos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.orders.update',
    descricao: 'Atualizar pedidos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.orders.delete',
    descricao: 'Deletar pedidos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.brands.view',
    descricao: 'Visualizar marcas do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.brands.create',
    descricao: 'Criar marcas do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.brands.update',
    descricao: 'Atualizar marcas do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.brands.delete',
    descricao: 'Deletar marcas do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.groups.view',
    descricao: 'Visualizar grupos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.groups.create',
    descricao: 'Criar grupos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.groups.update',
    descricao: 'Atualizar grupos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.groups.delete',
    descricao: 'Deletar grupos do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.clients.create',
    descricao: 'Criar clientes do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.clients.update',
    descricao: 'Atualizar clientes do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.clients.delete',
    descricao: 'Deletar clientes do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.clients.view',
    descricao: 'Visualizar clientes do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.cities.view',
    descricao: 'Visualizar municípios do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.account-receivable.view',
    descricao: 'Visualizar contas a receber do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.account-receivable.create',
    descricao: 'Criar contas a receber do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.account-receivable.update',
    descricao: 'Atualizar contas a receber do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.account-receivable.delete',
    descricao: 'Deletar contas a receber do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.account-payable.view',
    descricao: 'Visualizar contas a pagar do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.account-payable.create',
    descricao: 'Criar contas a pagar do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.account-payable.update',
    descricao: 'Atualizar contas a pagar do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.account-payable.delete',
    descricao: 'Deletar contas a pagar do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.employees.view',
    descricao: 'Visualizar funcionários do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.employees.create',
    descricao: 'Criar funcionários do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.employees.update',
    descricao: 'Atualizar funcionários do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.employees.delete',
    descricao: 'Deletar funcionários do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.suppliers.view',
    descricao: 'Visualizar fornecedores do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.suppliers.create',
    descricao: 'Criar fornecedores do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.suppliers.update',
    descricao: 'Atualizar fornecedores do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.suppliers.delete',
    descricao: 'Deletar fornecedores do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.service-providers.view',
    descricao: 'Visualizar prestadores do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.service-providers.create',
    descricao: 'Criar prestadores do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.service-providers.update',
    descricao: 'Atualizar prestadores do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.service-providers.delete',
    descricao: 'Deletar prestadores do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.deliveries.view',
    descricao: 'Visualizar entregas do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.deliveries.create',
    descricao: 'Criar entregas do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.deliveries.update',
    descricao: 'Atualizar entregas do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.deliveries.delete',
    descricao: 'Deletar entregas do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.call-centers.view',
    descricao: 'Visualizar atendimentos do call center do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.call-centers.create',
    descricao: 'Criar atendimentos do call center do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.call-centers.update',
    descricao: 'Atualizar atendimentos do call center do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.call-centers.delete',
    descricao: 'Deletar atendimentos do call center do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.purchases.view',
    descricao: 'Visualizar compras/entradas de mercadorias do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.purchases.create',
    descricao: 'Criar compras/entradas de mercadorias do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.purchases.update',
    descricao: 'Atualizar compras/entradas de mercadorias do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.purchases.delete',
    descricao: 'Deletar compras/entradas de mercadorias do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.fiscal-entries.view',
    descricao: 'Visualizar entradas fiscais (apoio) do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.fiscal-entries.create',
    descricao: 'Criar entradas fiscais (apoio) do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.fiscal-entries.update',
    descricao: 'Atualizar entradas fiscais (apoio) do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.fiscal-entries.delete',
    descricao: 'Deletar entradas fiscais (apoio) do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.adjustments.view',
    descricao: 'Visualizar acertos de estoque do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.adjustments.create',
    descricao: 'Criar acertos de estoque do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.adjustments.update',
    descricao: 'Atualizar acertos de estoque do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.adjustments.delete',
    descricao: 'Deletar acertos de estoque do tenant',
    module: 'tenant',
  },

  // ========= ORDENS DE PRODUÇÃO =========
  {
    key: 'tenant.production-orders.view',
    descricao: 'Visualizar ordens de produção do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.production-orders.create',
    descricao: 'Criar ordens de produção do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.production-orders.update',
    descricao: 'Atualizar ordens de produção do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.production-orders.delete',
    descricao: 'Deletar ordens de produção do tenant',
    module: 'tenant',
  },

  // ========= PROPOSTAS =========
  {
    key: 'tenant.proposals.view',
    descricao: 'Visualizar propostas comerciais do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.proposals.create',
    descricao: 'Criar propostas comerciais do tenant',
    module: 'tenant',
  },
  {
    key: 'tenant.proposals.update',
    descricao: 'Atualizar propostas comerciais do tenant',
    module: 'tenant',
  },

  // ========= CLASSIFICAÇÃO TRIBUTÁRIA IBS/CBS =========
  {
    key: 'tenant.tax-classifications.view',
    descricao: 'Visualizar códigos de classificação tributária IBS/CBS do tenant',
    module: 'tenant',
  },

  // ========= CENTROS DE CUSTO =========
  {
    key: 'tenant.cost-centers.view',
    descricao: 'Visualizar centros de custo do tenant',
    module: 'tenant',
  },

  // ========= SOLICITAÇÕES =========
  {
    key: 'integration-request.view',
    descricao: 'Visualizar solicitações de integração',
    module: 'integration-request',
  },
  {
    key: 'integration-request.create',
    descricao: 'Criar solicitações de integração',
    module: 'integration-request',
  },
  {
    key: 'integration-request.update',
    descricao: 'Atualizar solicitações de integração',
    module: 'integration-request',
  },
  {
    key: 'integration-request.delete',
    descricao: 'Deletar solicitações de integração',
    module: 'integration-request',
  },
  {
    key: 'integration-request.approve',
    descricao: 'Aprovar solicitações de integração',
    module: 'integration-request',
  },
  {
    key: 'integration-request.reject',
    descricao: 'Recusar solicitações de integração',
    module: 'integration-request',
  },

  // ========= AVISOS =========
  {
    key: 'core.announcement.view',
    descricao: 'Visualizar avisos',
    module: 'core',
  },
  {
    key: 'core.announcement.create',
    descricao: 'Criar avisos',
    module: 'core',
  },
  {
    key: 'core.announcement.update',
    descricao: 'Atualizar avisos',
    module: 'core',
  },
  {
    key: 'core.announcement.delete',
    descricao: 'Deletar avisos',
    module: 'core',
  },

  // ========= DASHBOARD DE USO =========
  {
    key: 'core.dashboard.view',
    descricao: 'Visualizar dashboard de uso da API',
    module: 'core',
  },
] as const satisfies readonly PermissionDefinition[];

export type PermissionKey = (typeof PERMISSIONS)[number]['key'];
