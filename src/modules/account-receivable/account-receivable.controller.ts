import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AccountReceivableService } from './account-receivable.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import {
  JwtAuthGuard,
  type ReqWithAuthContext,
} from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/infra/rbac/permissions.guard';
import { RequirePermissions } from 'src/infra/rbac/permissions.decorator';
import { GetAccountReceivablesQueryDto } from './dto/get-account-receivables-query.dto';
import { CreateAccountReceivableDto } from './dto/create-account-receivable.dto';
import { UpdateAccountReceivableDto } from './dto/update-account-receivable.dto';

@Controller('/account-receivable')
export class AccountReceivableController {
  constructor(
    private readonly accountReceivableService: AccountReceivableService,
  ) {}

  @Get()
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({ allOf: ['tenant.account-receivable.view'] })
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Obter contas a receber',
    description: 'Obtém uma lista de contas a receber da loja.',
  })
  @ApiQuery({
    name: 'storeId',
    default: 1,
    type: Number,
    description: 'Código da loja (LOJ_CODIGO)',
    required: false,
  })
  @ApiQuery({
    name: 'page',
    default: 1,
    type: Number,
    description: 'Página a ser retornada (Máximo 100)',
    required: false,
  })
  @ApiQuery({
    name: 'pageSize',
    default: 10,
    type: Number,
    description: 'Registros por página',
    required: false,
  })
  @ApiQuery({
    name: 'clientId',
    type: Number,
    description: 'ID do cliente',
    required: false,
  })
  @ApiQuery({
    name: 'arId',
    type: Number,
    description: 'ID da conta a receber',
    required: false,
  })
  @ApiQuery({
    name: 'situation',
    type: String,
    enum: ['A', 'L'],
    description: 'Situação da conta a receber (A - Aberto, L - Liquidado)',
    required: false,
  })
  @ApiQuery({
    name: 'startDate',
    type: String,
    description: 'Data inicial',
    required: false,
  })
  @ApiQuery({
    name: 'endDate',
    type: String,
    description: 'Data final',
    required: false,
  })
  @ApiResponse({
    status: 200,
    description: 'Contas a receber obtidas com sucesso.',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          CLI_CODIGO: { type: 'number', example: 1 },
          CLI_NOME: { type: 'string', example: 'Cliente de Teste' },
          CLI_FONE: { type: 'string', example: '11999999999' },
          CLI_CELULAR: { type: 'string', example: '11999999999' },
          CLI_CONCEITO: { type: 'string', example: 'A' },
          REC_NUMERO: { type: 'number', example: 100 },
          REC_SITUACAO: { type: 'string', example: 'A' },
          REC_DATAVENC: { type: 'string', example: '2024-05-15T00:00:00.000Z' },
          REC_VALOR: { type: 'number', example: 150.0 },
        },
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Token de autenticação inválido ou ausente.',
  })
  @ApiResponse({
    status: 403,
    description: 'Token de autenticação inválido ou ausente.',
  })
  async get(
    @Req() req: ReqWithAuthContext,
    @Query()
    params: GetAccountReceivablesQueryDto,
  ) {
    const { credentialsId, storeId: tokenStoreId } = req.authContext || {};

    if (!credentialsId) {
      throw new Error('Credentials ID not found in token');
    }

    if (!tokenStoreId) {
      throw new Error('Store ID not found in token');
    }

    const storeId =
      params.storeId !== undefined ? params.storeId : tokenStoreId;
    const page = params.page !== undefined ? params.page : 1;
    const pageSize = params.pageSize !== undefined ? params.pageSize : 10;

    return this.accountReceivableService.get(
      credentialsId,
      storeId,
      page,
      pageSize,
      params.clientId,
      params.arId,
      params.situation,
      params.startDate,
      params.endDate,
    );
  }

  @Post()
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({ allOf: ['tenant.account-receivable.create'] })
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Criar conta a receber',
    description:
      'Cria um novo título em CONTASRECEBER gerando REC_NUMERO via GEN_NUMEROREC. Defaults automáticos quando omitidos: REC_DATALANC = data atual (America/Sao_Paulo), REC_VALORORIG = REC_VALOR e REC_DATAVENCORIG = REC_DATAVENC.',
  })
  @ApiResponse({
    status: 201,
    description: 'Conta a receber criada com sucesso.',
  })
  @ApiResponse({ status: 400, description: 'Payload inválido.' })
  @ApiResponse({
    status: 403,
    description: 'Operador H2M não autorizado para outra filial.',
  })
  create(
    @Req() req: ReqWithAuthContext,
    @Body() body: CreateAccountReceivableDto,
  ) {
    const { credentialsId, storeId, type, usuCodigo } = req.authContext || {};
    if (!credentialsId) {
      throw new Error('Credentials ID not found in token');
    }

    return this.accountReceivableService.create(
      credentialsId,
      storeId,
      type,
      usuCodigo,
      body,
    );
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({ allOf: ['tenant.account-receivable.update'] })
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Atualizar conta a receber',
    description:
      'Atualiza parcialmente um título em CONTASRECEBER. Títulos já liquidados (REC_SITUACAO = "L") são absolutamente bloqueados para edição. Não há endpoint DELETE.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Número da conta a receber (REC_NUMERO)',
  })
  @ApiResponse({
    status: 200,
    description: 'Conta a receber atualizada com sucesso.',
  })
  @ApiResponse({ status: 400, description: 'Payload inválido.' })
  @ApiResponse({
    status: 403,
    description: 'Operador H2M não autorizado para outra filial.',
  })
  @ApiResponse({
    status: 404,
    description: 'Conta a receber não encontrada.',
  })
  @ApiResponse({
    status: 409,
    description: 'Título já liquidado (REC_SITUACAO = "L") não pode ser alterado.',
  })
  update(
    @Req() req: ReqWithAuthContext,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateAccountReceivableDto,
  ) {
    const { credentialsId, storeId, type, usuCodigo } = req.authContext || {};
    if (!credentialsId) {
      throw new Error('Credentials ID not found in token');
    }

    return this.accountReceivableService.update(
      credentialsId,
      storeId,
      type,
      usuCodigo,
      id,
      body,
    );
  }
}
