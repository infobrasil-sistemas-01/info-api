import { SetMetadata } from '@nestjs/common';

export const SKIP_PLAN_LIMIT_KEY = 'skipPlanLimit';

/**
 * Decorator para isentar rotas específicas dos limites de plano
 * (requisições por minuto/mês, maxPageSize e maxDateRangeDays) no PlanLimitInterceptor.
 */
export const SkipPlanLimit = () => SetMetadata(SKIP_PLAN_LIMIT_KEY, true);
