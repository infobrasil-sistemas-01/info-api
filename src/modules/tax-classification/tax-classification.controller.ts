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
import { GetTaxClassificationsQueryDto } from './dto/get-tax-classifications-query.dto';
import { TaxClassificationResponseDto } from './dto/tax-classification-response.dto';
import { TaxClassificationService } from './tax-classification.service';

@ApiTags('Tax Classifications')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('tax-classifications')
export class TaxClassificationController {
  constructor(
    private readonly taxClassificationService: TaxClassificationService,
  ) {}

  @Get()
  @SkipPlanLimit()
  @RequirePermissions({ allOf: ['tenant.tax-classifications.view'] })
  @ApiOperation({
    summary: 'Listar códigos de classificação tributária IBS/CBS',
    description:
      'Retorna os registros da tabela CODIGOSCLASSIFTRIBUTARIA_IBSCBS (padrão de 500 registros por página). Esta rota é isenta dos limites de cota/pageSize do plano comercial.',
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
    description: 'Lista de classificações tributárias retornada com sucesso.',
    type: [TaxClassificationResponseDto],
  })
  @ApiResponse({ status: 401, description: 'Token inválido ou ausente.' })
  @ApiResponse({ status: 403, description: 'Permissão insuficiente.' })
  get(
    @Req() req: ReqWithAuthContext,
    @Query() query: GetTaxClassificationsQueryDto,
    @IncludeCount() includeCount: boolean = false,
  ) {
    const credentialsId = req.authContext?.credentialsId;
    if (!credentialsId) {
      throw new Error('Credentials ID not found in token');
    }

    return this.taxClassificationService.get(
      credentialsId,
      query.page,
      query.pageSize,
      query.cicCodigo,
      query.search,
      includeCount,
    );
  }
}
