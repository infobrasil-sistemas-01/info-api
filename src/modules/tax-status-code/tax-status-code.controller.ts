import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { IncludeCount } from 'src/common/decorators/include-count.decorator';
import { RequirePermissions } from 'src/infra/rbac/permissions.decorator';
import { PermissionsGuard } from 'src/infra/rbac/permissions.guard';
import {
  JwtAuthGuard,
  type ReqWithAuthContext,
} from 'src/modules/auth/guards/jwt-auth.guard';
import { SkipPlanLimit } from 'src/modules/plan/decorators/skip-plan-limit.decorator';
import { GetTaxStatusCodesQueryDto } from './dto/get-tax-status-codes-query.dto';
import { TaxStatusCodeResponseDto } from './dto/tax-status-code-response.dto';
import { TaxStatusCodeService } from './tax-status-code.service';

@ApiTags('Tax Status Codes')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('tax-status-code')
export class TaxStatusCodeController {
  constructor(private readonly taxStatusCodeService: TaxStatusCodeService) {}

  @Get()
  @SkipPlanLimit()
  @RequirePermissions({ allOf: ['tenant.tax-classifications.view'] })
  @ApiOperation({
    summary: 'Listar códigos de situação tributária IBS/CBS (CST_IBSCBS)',
    description:
      'Retorna os registros da tabela CST_IBSCBS (padrão de 500 registros por página), compartilhando a permissão tenant.tax-classifications.view e isento dos limites de plano.',
  })
  @ApiHeader({
    name: 'X-Request-Count',
    required: false,
    description:
      'Se definido como "true", retorna cabeçalhos de paginação (X-Total-Count, X-Total-Pages, X-Current-Page, X-Per-Page).',
    schema: { type: 'string', example: 'true' },
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de CST IBS/CBS retornada com sucesso.',
    type: [TaxStatusCodeResponseDto],
  })
  @ApiResponse({ status: 401, description: 'Token inválido ou ausente.' })
  @ApiResponse({ status: 403, description: 'Permissão insuficiente.' })
  get(
    @Req() req: ReqWithAuthContext,
    @Query() query: GetTaxStatusCodesQueryDto,
    @IncludeCount() includeCount: boolean = false,
  ) {
    const credentialsId = req.authContext?.credentialsId;
    if (!credentialsId) {
      throw new Error('Credentials ID not found in token');
    }

    return this.taxStatusCodeService.get(
      credentialsId,
      query.page,
      query.pageSize,
      query.cicCodigo,
      query.search,
      includeCount,
    );
  }
}
