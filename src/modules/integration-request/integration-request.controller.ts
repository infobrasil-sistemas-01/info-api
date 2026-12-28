import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
  Patch,
  Delete,
  Param,
  InternalServerErrorException,
  NotFoundException,
  Render,
} from '@nestjs/common';
import {
  ApiExcludeController,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import type { Response } from 'express';
import { join, basename } from 'path';
import { existsSync } from 'fs';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { ReqWithAuthContext } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/infra/rbac/permissions.guard';
import { RequirePermissions } from 'src/infra/rbac/permissions.decorator';
import { CreateIntegrationRequestDto } from './dto/create-integration-request.dto';
import { CreateScopeExpansionRequestDto } from './dto/create-scope-expansion-request.dto';
import { IntegrationRequestService } from './integration-request.service';
import { UserService } from '../user/user.service';

@ApiTags('Integration Requests')
@ApiExcludeController()
@Controller('integration')
export class IntegrationRequestController {
  constructor(
    private readonly service: IntegrationRequestService,
    private readonly userService: UserService,
  ) {}

  @Get(['', '/'])
  @ApiOperation({ summary: 'Serve a landing page do serviço' })
  serveLanding(@Res() res: Response) {
    const path = this.getTemplatePath('landing.html');
    return res.sendFile(path);
  }

  @Get('setup-password/:token')
  @ApiOperation({ summary: 'Serve a interface de configuração de senha' })
  serveSetupPassword(@Res() res: Response) {
    const path = this.getTemplatePath('setup-password.html');
    return res.sendFile(path);
  }

  @Post('setup-password/:token')
  @ApiOperation({ summary: 'Gera e configura a senha do usuário via token' })
  async handleSetupPassword(@Param('token') token: string) {
    return this.userService.setupPasswordByToken(token);
  }

  @Get('client')
  @ApiOperation({ summary: 'Serve o dashboard do cliente' })
  clientDashboard(@Res() res: Response) {
    const path = this.getTemplatePath('client.html');
    return res.sendFile(path);
  }

  @Get('form')
  @ApiOperation({ summary: 'Serve a interface de formulário para o cliente' })
  serveForm(@Res() res: Response) {
    const path = this.getTemplatePath('form.html');
    return res.sendFile(path);
  }

  @Get('admin')
  @ApiOperation({ summary: 'Serve o painel administrativo para o suporte' })
  serveAdmin(@Res() res: Response) {
    const path = this.getTemplatePath('admin.html');
    return res.sendFile(path);
  }

  @Get('assets/:file')
  @ApiOperation({
    summary: 'Serve arquivos estáticos para o painel administrativo',
  })
  serveAssets(@Param('file') file: string, @Res() res: Response) {
    const path = this.getTemplatePath(join('assets', file));
    return res.sendFile(path);
  }

  @Get('api/guides')
  @ApiOperation({ summary: 'Lista os guias de integração disponíveis' })
  async getGuides() {
    return this.service.getGuides();
  }

  @Get('api/admin/guides')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({
    anyOf: [
      'integration-request.view',
      'integration-request.approve',
      'core.announcement.view',
      'core.user.view',
    ],
  })
  @ApiOperation({ summary: 'Lista todos os guias para o painel administrativo' })
  async getAdminGuides() {
    return this.service.getAllGuidesAdmin();
  }

  @Post('api/admin/guides')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({
    anyOf: [
      'integration-request.approve',
      'core.announcement.create',
      'core.user.create',
    ],
  })
  @ApiOperation({ summary: 'Cria um novo guia no catálogo' })
  async createAdminGuide(@Body() body: any) {
    return this.service.createGuide(body);
  }

  @Patch('api/admin/guides/:id')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({
    anyOf: [
      'integration-request.approve',
      'core.announcement.create',
      'core.user.create',
    ],
  })
  @ApiOperation({ summary: 'Atualiza dados ou status de um guia' })
  async updateAdminGuide(@Param('id') id: string, @Body() body: any) {
    return this.service.updateGuide(id, body);
  }

  @Delete('api/admin/guides/:id')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({
    anyOf: [
      'integration-request.delete',
      'integration-request.approve',
      'core.announcement.delete',
      'core.user.delete',
    ],
  })
  @ApiOperation({ summary: 'Exclui um guia' })
  async deleteAdminGuide(@Param('id') id: string) {
    return this.service.deleteGuide(id);
  }

  @Get('guides/:file')
  @ApiOperation({ summary: 'Serve os guias em PDF públicos' })
  serveGuide(@Param('file') file: string, @Res() res: Response) {
    const safeFile = basename(file);
    const paths = [
      join(process.cwd(), 'docs', 'guides', safeFile),
      join(__dirname, '..', '..', '..', '..', 'docs', 'guides', safeFile),
      join(__dirname, '..', '..', '..', 'docs', 'guides', safeFile),
      join(__dirname, '..', '..', 'docs', 'guides', safeFile),
      join(__dirname, '..', 'docs', 'guides', safeFile),
      join(__dirname, 'docs', 'guides', safeFile),
    ];

    for (const p of paths) {
      if (existsSync(p)) {
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `inline; filename="${safeFile}"`);
        return res.sendFile(p);
      }
    }

    throw new NotFoundException(`Guia ${safeFile} não encontrado.`);
  }

  private getTemplatePath(fileName: string): string {
    const paths = [
      // 1. Caminho padrão no build (dist/src/modules/integration-request/templates/...)
      join(__dirname, 'templates', fileName),
      // 2. Caminho alternativo no build (dist/modules/integration-request/templates/...)
      // Se __dirname for 'dist/src/modules/integration-request', subimos 3 níveis para chegar em 'dist'
      join(
        __dirname,
        '..',
        '..',
        '..',
        'modules',
        'integration-request',
        'templates',
        fileName,
      ),
      // 3. Outro caminho alternativo (dist/src/modules/integration-request/templates/...)
      join(__dirname, '..', 'templates', fileName),
      // 4. Caminho em desenvolvimento (src/modules/...)
      join(
        process.cwd(),
        'src',
        'modules',
        'integration-request',
        'templates',
        fileName,
      ),
    ];

    for (const p of paths) {
      if (existsSync(p)) return p;
    }

    throw new InternalServerErrorException(
      `Template ${fileName} não encontrado em nenhum dos locais esperados.`,
    );
  }

  @Post()
  @ApiOperation({ summary: 'Cria uma nova solicitação de integração' })
  @ApiResponse({ status: 201, description: 'Solicitação criada com sucesso' })
  create(@Body() dto: CreateIntegrationRequestDto) {
    return this.service.create(dto);
  }

  @Post('scope-expansion')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary:
      'Cria uma solicitação de expansão de escopo para o usuário autenticado',
  })
  @ApiResponse({ status: 201, description: 'Solicitação criada com sucesso' })
  createScopeExpansion(
    @Req() req: ReqWithAuthContext,
    @Body() dto: CreateScopeExpansionRequestDto,
  ) {
    const userId = req.authContext?.userId;
    if (!userId) {
      throw new Error('User ID not found in token');
    }
    return this.service.createScopeExpansion(userId, dto);
  }

  @Get('scope-expansion/mine')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Lista as solicitações de expansão de escopo do usuário logado',
  })
  findMyScopeExpansions(@Req() req: ReqWithAuthContext) {
    const userId = req.authContext?.userId;
    if (!userId) {
      throw new Error('User ID not found in token');
    }
    return this.service.findMyScopeExpansions(userId);
  }

  @Get('confirm/:id')
  @ApiOperation({ summary: 'Confirma o e-mail do cliente' })
  async confirm(@Param('id') id: string, @Res() res: Response) {
    try {
      await this.service.confirm(id);
      const path = this.getTemplatePath('confirmed.html');
      return res.sendFile(path);
    } catch (error) {
      // Mesmo se der erro, vamos mostrar uma página amigável (ou o erro)
      const path = this.getTemplatePath('confirmed.html');
      // Passar contexto via query ou algo similar se fosse SSR,
      // mas como é static, o confirmed.html pode lidar com estados via JS se necessário.
      // Por simplicidade, vamos apenas enviar o arquivo.
      return res.sendFile(path);
    }
  }

  @Get('list')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({ anyOf: ['integration-request.view'] })
  @ApiOperation({
    summary: 'Lista todas as solicitações (Requer autenticação)',
  })
  findAll() {
    return this.service.findAll();
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({
    anyOf: ['integration-request.approve', 'integration-request.reject'],
  })
  @ApiOperation({ summary: 'Atualiza o status de uma solicitação' })
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: string,
    @Body('rejectionReason') rejectionReason?: string,
  ) {
    return this.service.updateStatus(id, status, rejectionReason);
  }

  @Post('sync-databases')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({
    anyOf: ['integration-request.view', 'integration-request.approve'],
  })
  @ApiOperation({
    summary:
      'Sincroniza os dados de conexão das solicitações pelo CNPJ usando o CSV de lojas',
  })
  syncDatabases() {
    return this.service.syncDatabasesByCnpj();
  }

  @Patch(':id/sync-database')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({
    anyOf: ['integration-request.view', 'integration-request.approve'],
  })
  @ApiOperation({
    summary: 'Sincroniza o banco de uma solicitação específica pelo CNPJ',
  })
  syncSingleDatabase(@Param('id') id: string) {
    return this.service.syncSingleDatabaseById(id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions({ anyOf: ['integration-request.delete'] })
  @ApiOperation({ summary: 'Exclui uma solicitação' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
