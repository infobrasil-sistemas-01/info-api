import type { ReqWithAuthContext } from './../auth/guards/jwt-auth.guard';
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
import { AccountPayableService } from './account-payable.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';
import { PermissionsGuard } from 'src/infra/rbac/permissions.guard';
import { RequirePermissions } from 'src/infra/rbac/permissions.decorator';
import {
  AccountPayableDetailResponseDto,
  AccountPayableSummaryResponseDto,
} from './dto/account-payable-response.dto';
import { AccountPayableQueryDto } from './dto/account-payable-query.dto';
import { CreateAccountPayableDto } from './dto/create-account-payable.dto';
import { UpdateAccountPayableDto } from './dto/update-account-payable.dto';

@Controller('account-payable')
export class AccountPayableController {
  constructor(private readonly accountPayableService: AccountPayableService) {}

  @Get()
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({ allOf: ['tenant.account-payable.view'] })
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Listar contas a pagar (Resumo)',
    description:
      'Retorna uma lista paginada e resumida de contas a pagar baseada nos filtros.',
    tags: ['Account Payable'],
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de contas a pagar.',
    type: [AccountPayableSummaryResponseDto],
  })
  @ApiResponse({
    status: 400,
    description: 'Erro de validação nos filtros.',
  })
  getAccountPayable(
    @Req() req: ReqWithAuthContext,
    @Query() query: AccountPayableQueryDto,
  ) {
    const credentialsId = req.authContext?.credentialsId;

    if (!credentialsId) {
      throw new Error('Credentials ID not found in token');
    }

    return this.accountPayableService.get(
      credentialsId,
      query.page,
      query.pageSize,
      query.storeId,
      query.supplierId,
      query.situation,
      query.startDate,
      query.endDate,
      query.costCenterId,
      query.paymentStartDate,
      query.paymentEndDate,
    );
  }

  @Get('/id/:id')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({ allOf: ['tenant.account-payable.view'] })
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Buscar detalhes da conta a pagar',
    description:
      'Retorna os detalhes completos de uma conta a pagar pelo ID (PAG_NUMERO).',
    tags: ['Account Payable'],
  })
  @ApiResponse({
    status: 200,
    description: 'Detalhes da conta a pagar.',
    type: AccountPayableDetailResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Conta a pagar não encontrada.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Número da conta a pagar (PAG_NUMERO)',
  })
  getAccountPayableById(
    @Req() req: ReqWithAuthContext,
    @Param('id', ParseIntPipe) id: number,
  ) {
    const credentialsId = req.authContext?.credentialsId;

    if (!credentialsId) {
      throw new Error('Credentials ID not found in token');
    }

    return this.accountPayableService.getById(credentialsId, id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({ allOf: ['tenant.account-payable.create'] })
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Criar conta a pagar',
    description:
      'Cria um novo título em CONTASPAGAR gerando PAG_NUMERO via GEN_NUMEROPAG. Defaults automáticos quando omitidos: PAG_DATAMOV = data atual (America/Sao_Paulo), PAG_DATACOMPETENCIA = PAG_DATAMOV e PAG_TOTAL = PAG_VALOR + (PAG_VALORACRESCIMO ?? 0) + (PAG_VALORMULTA ?? 0) - (PAG_VRDESCACRESC ?? 0).',
    tags: ['Account Payable'],
  })
  @ApiResponse({
    status: 201,
    description: 'Conta a pagar criada com sucesso.',
  })
  @ApiResponse({ status: 400, description: 'Payload inválido.' })
  @ApiResponse({
    status: 403,
    description: 'Operador H2M não autorizado para outra filial.',
  })
  createAccountPayable(
    @Req() req: ReqWithAuthContext,
    @Body() body: CreateAccountPayableDto,
  ) {
    const { credentialsId, storeId, type, usuCodigo } = req.authContext || {};
    if (!credentialsId) {
      throw new Error('Credentials ID not found in token');
    }

    return this.accountPayableService.create(
      credentialsId,
      storeId,
      type,
      usuCodigo,
      body,
    );
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({ allOf: ['tenant.account-payable.update'] })
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Atualizar conta a pagar',
    description:
      'Atualiza parcialmente um título em CONTASPAGAR. Títulos já liquidados (PAG_SITUACAO = "L") são absolutamente bloqueados para edição. Não há endpoint DELETE.',
    tags: ['Account Payable'],
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Número da conta a pagar (PAG_NUMERO)',
  })
  @ApiResponse({
    status: 200,
    description: 'Conta a pagar atualizada com sucesso.',
  })
  @ApiResponse({ status: 400, description: 'Payload inválido.' })
  @ApiResponse({
    status: 403,
    description: 'Operador H2M não autorizado para outra filial.',
  })
  @ApiResponse({
    status: 404,
    description: 'Conta a pagar não encontrada.',
  })
  @ApiResponse({
    status: 409,
    description: 'Título já liquidado (PAG_SITUACAO = "L") não pode ser alterado.',
  })
  updateAccountPayable(
    @Req() req: ReqWithAuthContext,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateAccountPayableDto,
  ) {
    const { credentialsId, storeId, type, usuCodigo } = req.authContext || {};
    if (!credentialsId) {
      throw new Error('Credentials ID not found in token');
    }

    return this.accountPayableService.update(
      credentialsId,
      storeId,
      type,
      usuCodigo,
      id,
      body,
    );
  }
}
