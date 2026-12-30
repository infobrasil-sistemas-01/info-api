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
import { GetCostCentersQueryDto } from './dto/get-cost-centers-query.dto';
import { CostCenterResponseDto } from './dto/cost-center-response.dto';
import { CostCenterService } from './cost-center.service';

@ApiTags('Cost Centers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('cost-centers')
export class CostCenterController {
  constructor(private readonly costCenterService: CostCenterService) {}

  @Get()
  @RequirePermissions({ allOf: ['tenant.cost-centers.view'] })
  @ApiOperation({
    summary: 'Listar centros de custo',
    description:
      'Retorna a lista paginada de centros de custo (CENTROS) do tenant, com busca por descrição e filtro opcional por situação.',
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
    description: 'Lista de centros de custo retornada com sucesso.',
    type: [CostCenterResponseDto],
  })
  @ApiResponse({ status: 401, description: 'Token inválido ou ausente.' })
  @ApiResponse({ status: 403, description: 'Permissão insuficiente.' })
  get(
    @Req() req: ReqWithAuthContext,
    @Query() query: GetCostCentersQueryDto,
    @IncludeCount() includeCount: boolean = false,
  ) {
    const credentialsId = req.authContext?.credentialsId;
    if (!credentialsId) {
      throw new Error('Credentials ID not found in token');
    }

    return this.costCenterService.get(
      credentialsId,
      query.page,
      query.pageSize,
      query.search,
      query.situation,
      includeCount,
    );
  }
}
