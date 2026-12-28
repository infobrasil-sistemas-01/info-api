import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, basename } from 'path';
import { RegistryPrismaService } from 'src/infra/prisma/registry-prisma.service';
import { CreateIntegrationRequestDto } from './dto/create-integration-request.dto';
import { CreateScopeExpansionRequestDto } from './dto/create-scope-expansion-request.dto';
import { EmailService } from 'src/infra/email/email.service';
import { EnvService } from 'src/config/env/env.service';

export interface IStoreCsvRecord {
  server: string;
  host: string;
  port: number;
  alias: string;
  cname: string;
  storeCode: number;
  tradeName: string;
  legalName: string;
  cnpj: string;
}

@Injectable()
export class IntegrationRequestService {
  private readonly logger = new Logger(IntegrationRequestService.name);
  private storesCache: IStoreCsvRecord[] | null = null;

  constructor(
    private readonly prisma: RegistryPrismaService,
    private readonly emailService: EmailService,
    private readonly env: EnvService,
  ) {}

  private getCsvPath(): string {
    const paths = [
      join(process.cwd(), 'docs', 'relatorio_lojas.csv'),
      join(__dirname, '..', '..', '..', '..', 'docs', 'relatorio_lojas.csv'),
      join(__dirname, '..', '..', '..', 'docs', 'relatorio_lojas.csv'),
      join(__dirname, '..', '..', 'docs', 'relatorio_lojas.csv'),
      join(__dirname, '..', 'docs', 'relatorio_lojas.csv'),
      join(__dirname, 'docs', 'relatorio_lojas.csv'),
    ];

    for (const p of paths) {
      if (existsSync(p)) return p;
    }

    return join(process.cwd(), 'docs', 'relatorio_lojas.csv');
  }

  getStoresFromCsv(forceReload = false): IStoreCsvRecord[] {
    if (this.storesCache && !forceReload) {
      return this.storesCache;
    }

    const csvPath = this.getCsvPath();
    if (!existsSync(csvPath)) {
      this.logger.warn(`Arquivo CSV de lojas não encontrado em: ${csvPath}`);
      return [];
    }

    try {
      const fileContent = readFileSync(csvPath, 'utf8');
      const lines = fileContent
        .split(/\r?\n/)
        .filter((l) => l.trim().length > 0);
      if (lines.length <= 1) {
        return [];
      }

      const records: IStoreCsvRecord[] = [];
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const cols = line.split(';');
        if (cols.length < 5) continue;

        const server = (cols[0] || '').trim();
        const host = (cols[1] || '').trim();
        const port = parseInt((cols[2] || '3050').trim(), 10) || 3050;
        const alias = (cols[3] || '').trim();
        const cname = (cols[4] || '').trim() || `${host}/${port}:${alias}`;
        const storeCode = parseInt((cols[5] || '1').trim(), 10) || 1;
        const tradeName = (cols[6] || '').trim();
        const legalName = (cols[7] || '').trim();
        const rawCnpj = (cols[8] || '').trim();
        const cleanCnpj = rawCnpj.replace(/\D/g, '').trim();
        const cnpj = /^0+$/.test(cleanCnpj) ? '' : cleanCnpj;

        records.push({
          server,
          host,
          port,
          alias,
          cname,
          storeCode,
          tradeName,
          legalName,
          cnpj,
        });
      }

      this.storesCache = records;
      return records;
    } catch (err: any) {
      this.logger.error(`Erro ao ler ${csvPath}: ${err.message}`, err.stack);
      return [];
    }
  }

  getStoreByCnpj(rawCnpj?: string | null): IStoreCsvRecord | null {
    if (!rawCnpj) return null;
    const clean = String(rawCnpj).replace(/\D/g, '').trim();
    if (!clean || /^0+$/.test(clean)) return null;

    const paddedClean = clean.padStart(14, '0');
    const stores = this.getStoresFromCsv();

    const found =
      stores.find((s) => {
        if (!s.cnpj) return false;
        const sClean = s.cnpj.replace(/\D/g, '').trim();
        const sPadded = sClean.padStart(14, '0');
        return (
          sClean === clean ||
          sPadded === paddedClean ||
          sClean === paddedClean ||
          sPadded === clean
        );
      }) || null;

    if (found) {
      this.logger.log(
        `Loja encontrada no CSV para o CNPJ ${rawCnpj} (limpo: ${clean}): ${found.cname} (${found.tradeName})`,
      );
    } else {
      this.logger.warn(
        `Nenhuma loja encontrada no CSV para o CNPJ ${rawCnpj} (limpo: ${clean}). Total de lojas carregadas: ${stores.length}`,
      );
    }

    return found;
  }

  async create(dto: CreateIntegrationRequestDto) {
    const isDatacenter = !dto.hostingType || dto.hostingType === 'DATACENTER';
    let databaseConfig = dto.database;

    if (isDatacenter) {
      const store = dto.cnpj ? this.getStoreByCnpj(dto.cnpj) : null;
      if (store) {
        databaseConfig = {
          host: store.host,
          port: store.port,
          database: store.alias,
        };
      } else if (!databaseConfig || !databaseConfig.host) {
        databaseConfig = {
          host: 'DATACENTER',
          port: 0,
          database: 'DATACENTER',
        };
      }
    } else {
      if (!databaseConfig || !databaseConfig.host) {
        databaseConfig = {
          host: dto.fixedIp || 'N/A',
          port: 3050,
          database: 'DADOS.FDB',
        };
      }
    }

    const request = await this.prisma.integrationRequest.create({
      data: {
        clientName: dto.clientName,
        legalName: dto.legalName,
        cnpj: dto.cnpj,
        hostingType: dto.hostingType || 'DATACENTER',
        fixedIp: dto.fixedIp,
        database: databaseConfig as any,
        modules: dto.modules,
        scopes: dto.scopes as any,
        objective: dto.objective,
        technicalContact: dto.technicalContact as any,
        responsiblePerson: dto.responsiblePerson as any,
        status: 'AWAITING_CONFIRMATION',
      },
    });

    this.logger.log(
      `Nova solicitação de integração (Aguardando Confirmação): ${request.id} - ${request.clientName}`,
    );

    const baseUrl =
      this.env.get('NODE_ENV') === 'production'
        ? 'https://info-api.infobrasilsistemas.com.br'
        : `http://localhost:${this.env.get('PORT') || 3000}`;

    const confirmUrl = `${baseUrl}/integration/confirm/${request.id}`;

    // Notificar Cliente para Confirmar E-mail
    this.emailService
      .sendEmail(
        dto.technicalContact.email,
        'Confirmação de E-mail - Solicitação de Integração InfoBrasil',
        `
      <div style="font-family: sans-serif; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px;">
        <h2 style="color: #059669; margin-top: 0;">Falta pouco!</h2>
        <p>Olá, <strong>${dto.technicalContact.name}</strong>.</p>
        <p>Recebemos sua solicitação de integração para o cliente <strong>${request.clientName}</strong>.</p>
        <p>Para que possamos prosseguir com a análise técnica, por favor confirme seu e-mail clicando no botão abaixo:</p>
        <div style="text-align: center; margin: 32px 0;">
          <a href="${confirmUrl}" style="background: #059669; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Confirmar meu E-mail</a>
        </div>
        <p style="font-size: 0.85rem; color: #666;">Se o botão não funcionar, copie e cole o link abaixo no seu navegador:</p>
        <p style="font-size: 0.85rem; color: #059669; word-break: break-all;">${confirmUrl}</p>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0;">
        <p style="font-weight: bold; margin-bottom: 4px;">InfoBrasil Sistemas</p>
        <p style="font-size: 0.8rem; color: #94a3b8; margin-top: 0;">Este é um e-mail automático, não é necessário responder.</p>
      </div>
      `,
      )
      .catch((err) =>
        this.logger.error('Erro ao enviar e-mail de confirmação', err.stack),
      );

    return request;
  }

  async confirm(id: string) {
    const request = await this.prisma.integrationRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Solicitação não encontrada');
    }

    if (request.status !== 'AWAITING_CONFIRMATION') {
      return {
        message: 'E-mail já confirmado ou solicitação em outro estado.',
        status: request.status,
      };
    }

    const updatedRequest = await this.prisma.integrationRequest.update({
      where: { id },
      data: { status: 'PENDING' },
    });

    this.logger.log(
      `E-mail confirmado para solicitação: ${id} - ${request.clientName}`,
    );

    // Agora sim, notificar Suporte e Cliente que o processo começou
    this.notifyOnConfirmation(updatedRequest);

    return { message: 'E-mail confirmado com sucesso!', status: 'PENDING' };
  }

  private async notifyOnConfirmation(request: any) {
    // Notificar Suporte
    this.emailService
      .sendToSupport(
        `Nova Solicitação de Integração: ${request.clientName}`,
        `
      <div style="font-family: sans-serif; color: #333;">
        <h2 style="color: #059669;">Nova Solicitação de Integração</h2>
        <p>Uma nova solicitação foi <strong>confirmada via e-mail</strong> e está pronta para análise:</p>
        <ul>
          <li><strong>Cliente:</strong> ${request.clientName}</li>
          <li><strong>CNPJ:</strong> ${request.cnpj}</li>
          <li><strong>Hospedagem:</strong> ${request.hostingType}</li>
          <li><strong>Módulos:</strong> ${request.modules.join(', ')}</li>
        </ul>
        <p><a href="https://info-api.infobrasilsistemas.com.br/integration/admin" style="background: #059669; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Acessar Painel Admin</a></p>
      </div>
      `,
      )
      .catch((err) =>
        this.logger.error(
          'Erro ao notificar suporte pós-confirmação',
          err.stack,
        ),
      );

    // Notificar Cliente
    this.emailService
      .sendEmail(
        request.technicalContact.email,
        'Solicitação de Integração Recebida - InfoBrasil',
        `
      <div style="font-family: sans-serif; color: #333;">
        <h2 style="color: #059669;">Olá, ${request.technicalContact.name}</h2>
        <p>Seu e-mail foi confirmado com sucesso!</p>
        <p>Sua solicitação de integração para o cliente <strong>${request.clientName}</strong> agora está em nossa fila de análise.</p>
        <p>Nossa equipe técnica irá analisar os dados e entraremos em contato em breve.</p>
        <hr>
        <p style="font-weight: bold;">InfoBrasil Sistemas</p>
      </div>
      `,
      )
      .catch((err) =>
        this.logger.error(
          'Erro ao notificar cliente pós-confirmação',
          err.stack,
        ),
      );
  }

  async createScopeExpansion(
    userId: string,
    dto: CreateScopeExpansionRequestDto,
  ) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        dbCredentials: true,
        role: { select: { name: true } },
      },
    });

    if (!user) {
      throw new NotFoundException('Usuário solicitante não encontrado.');
    }

    const databaseConfig = user.dbCredentials
      ? {
          host: user.dbCredentials.host,
          port: user.dbCredentials.port,
          database: user.dbCredentials.database,
        }
      : { host: 'N/A', port: 0, database: 'N/A' };

    const contactPayload = {
      name: user.user,
      email: user.email || '',
      phone: '',
    };

    const request = await this.prisma.integrationRequest.create({
      data: {
        clientName: user.user,
        legalName: user.user,
        hostingType: 'DATACENTER',
        database: databaseConfig as any,
        modules: dto.modules,
        scopes: dto.scopes as any,
        objective: dto.objective,
        technicalContact: contactPayload as any,
        responsiblePerson: contactPayload as any,
        status: 'PENDING',
        requestType: 'SCOPE_EXPANSION',
        requesterUserId: user.id,
        requesterUsername: user.user,
      },
      include: {
        requesterUser: {
          select: {
            id: true,
            user: true,
            email: true,
            role: { select: { name: true } },
          },
        },
      },
    });

    this.logger.log(
      `Nova solicitação de expansão de escopo: ${request.id} - Usuário: ${user.user}`,
    );

    const scopesHtml = dto.scopes
      .map(
        (s) =>
          `<li><strong>${s.resource}:</strong> ${s.actions.join(', ')}</li>`,
      )
      .join('');

    this.emailService
      .sendToSupport(
        `Expansão de Escopo Solicitada: ${user.user}`,
        `
      <div style="font-family: sans-serif; color: #333;">
        <h2 style="color: #2563eb;">Solicitação de Expansão de Escopo</h2>
        <p>Um usuário ativo solicitou acesso a novos recursos na API:</p>
        <ul>
          <li><strong>Usuário Solicitante:</strong> ${user.user}</li>
          <li><strong>E-mail:</strong> ${user.email || 'Não informado'}</li>
          <li><strong>Cargo Atual:</strong> ${user.role?.name || 'Sem cargo'}</li>
          <li><strong>Justificativa:</strong> ${dto.objective}</li>
        </ul>
        <p><strong>Escopos Solicitados:</strong></p>
        <ul>${scopesHtml}</ul>
        <p><a href="https://info-api.infobrasilsistemas.com.br/integration/admin" style="background: #059669; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Acessar Painel Admin</a></p>
      </div>
      `,
      )
      .catch((err) =>
        this.logger.error(
          'Erro ao notificar suporte sobre expansão de escopo',
          err.stack,
        ),
      );

    return request;
  }

  async findMyScopeExpansions(userId: string) {
    return this.prisma.integrationRequest.findMany({
      where: {
        requesterUserId: userId,
        requestType: 'SCOPE_EXPANSION',
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAll() {
    return this.prisma.integrationRequest.findMany({
      include: {
        requesterUser: {
          select: {
            id: true,
            user: true,
            email: true,
            role: { select: { name: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: string, status: string, rejectionReason?: string) {
    const existing = await this.prisma.integrationRequest.findUnique({
      where: { id },
      include: {
        requesterUser: {
          select: { email: true, user: true },
        },
      },
    });
    if (!existing) throw new NotFoundException('Solicitação não encontrada');

    if (existing.status === 'AWAITING_CONFIRMATION') {
      throw new ForbiddenException(
        'Esta solicitação ainda não foi confirmada via e-mail pelo cliente.',
      );
    }

    const request = await this.prisma.integrationRequest.update({
      where: { id },
      data: { status, rejectionReason },
    });

    const statusTraduzido = status === 'APPROVED' ? 'APROVADA' : 'RECUSADA';
    const cor = status === 'APPROVED' ? '#059669' : '#ef4444';
    const isExpansion = request.requestType === 'SCOPE_EXPANSION';
    const recipientEmail =
      (request.technicalContact as any)?.email || existing.requesterUser?.email;

    if (recipientEmail) {
      const subject = isExpansion
        ? `Sua solicitação de expansão de escopo foi ${statusTraduzido}`
        : `Sua solicitação de integração foi ${statusTraduzido}`;

      const approvedBody = isExpansion
        ? '<p>Os novos escopos solicitados foram aprovados e liberados para o seu usuário.</p>'
        : '<p>Nossa equipe entrará em contato para fornecer as chaves de acesso e próximos passos.</p>';

      this.emailService
        .sendEmail(
          recipientEmail,
          subject,
          `
      <div style="font-family: sans-serif; color: #333;">
        <h2 style="color: ${cor};">Solicitação ${statusTraduzido}</h2>
        <p>Olá, temos uma atualização sobre a ${isExpansion ? 'solicitação de expansão de escopo' : 'solicitação de integração'} ${isExpansion ? `do usuário <strong>${request.requesterUsername || request.clientName}</strong>` : `do cliente <strong>${request.clientName}</strong>`}.</p>
        <p>O status atual é: <span style="font-weight: bold; color: ${cor};">${statusTraduzido}</span></p>
        ${
          status === 'APPROVED'
            ? approvedBody
            : `
            <p>Infelizmente sua solicitação não foi aprovada neste momento.</p>
            ${rejectionReason ? `<p><strong>Motivo da recusa:</strong> ${rejectionReason}</p>` : ''}
            <p>Para mais detalhes ou para realizar uma nova solicitação corrigida, entre em contato com nosso suporte.</p>
            `
        }
        <hr>
        <p style="font-weight: bold;">InfoBrasil Sistemas</p>
      </div>
      `,
        )
        .catch((err) =>
          this.logger.error('Erro ao notificar cliente sobre status', err.stack),
        );
    }

    return request;
  }

  async remove(id: string) {
    return this.prisma.integrationRequest.delete({
      where: { id },
    });
  }

  async syncDatabasesByCnpj() {
    const allRequests = await this.prisma.integrationRequest.findMany();
    let updatedCount = 0;
    let notFoundCount = 0;
    const results: {
      id: string;
      clientName: string;
      cnpj?: string | null;
      synced: boolean;
      database?: any;
    }[] = [];

    // Forçar recarga do CSV para sincronizar com base atualizada
    this.getStoresFromCsv(true);

    for (const req of allRequests) {
      if (req.hostingType === 'CLIENT_SERVER') {
        continue;
      }

      if (!req.cnpj) {
        notFoundCount++;
        results.push({
          id: req.id,
          clientName: req.clientName,
          cnpj: req.cnpj,
          synced: false,
        });
        continue;
      }

      const store = this.getStoreByCnpj(req.cnpj);
      if (store) {
        const updatedDb = {
          host: store.host,
          port: store.port,
          database: store.alias,
        };

        await this.prisma.integrationRequest.update({
          where: { id: req.id },
          data: {
            database: updatedDb as any,
          },
        });

        updatedCount++;
        results.push({
          id: req.id,
          clientName: req.clientName,
          cnpj: req.cnpj,
          synced: true,
          database: updatedDb,
        });
      } else {
        notFoundCount++;
        results.push({
          id: req.id,
          clientName: req.clientName,
          cnpj: req.cnpj,
          synced: false,
        });
      }
    }

    this.logger.log(
      `Sincronização de bancos por CNPJ concluída: ${updatedCount} atualizados de ${allRequests.length} totais.`,
    );

    return {
      total: allRequests.length,
      updatedCount,
      notFoundCount,
      updatedList: results.filter((r) => r.synced),
      notFoundList: results.filter((r) => !r.synced),
      results,
    };
  }

  async syncSingleDatabaseById(id: string) {
    const request = await this.prisma.integrationRequest.findUnique({
      where: { id },
    });
    if (!request) throw new NotFoundException('Solicitação não encontrada');

    if (!request.cnpj) {
      throw new BadRequestException(
        'Esta solicitação não possui CNPJ cadastrado',
      );
    }

    const store = this.getStoreByCnpj(request.cnpj);
    if (!store) {
      throw new NotFoundException(
        `Nenhuma loja encontrada no CSV para o CNPJ ${request.cnpj}`,
      );
    }

    const updatedDb = {
      host: store.host,
      port: store.port,
      database: store.alias,
    };

    const updated = await this.prisma.integrationRequest.update({
      where: { id },
      data: {
        database: updatedDb as any,
      },
    });

    this.logger.log(
      `Banco sincronizado com sucesso para solicitação ${id} (CNPJ: ${request.cnpj}) -> ${store.cname}`,
    );

    return {
      message: 'Banco de dados sincronizado com sucesso!',
      store,
      database: updatedDb,
      request: updated,
    };
  }

  async getGuides() {
    try {
      return await this.prisma.integrationGuide.findMany({
        where: { active: true },
        orderBy: [{ category: 'asc' }, { code: 'asc' }],
      });
    } catch (err: any) {
      this.logger.error(
        `Erro ao consultar integration_guides no banco: ${err?.message || err}`,
        err?.stack,
      );
      return [];
    }
  }

  async getAllGuidesAdmin() {
    return this.prisma.integrationGuide.findMany({
      orderBy: [{ createdAt: 'desc' }],
    });
  }

  async createGuide(dto: {
    title: string;
    code?: string;
    description: string;
    category: string;
    publicUrl?: string;
    active?: boolean;
    fileName?: string;
    fileBase64?: string;
  }) {
    let finalUrl = dto.publicUrl;

    if (dto.fileBase64 && dto.fileName) {
      const safeName = basename(dto.fileName).replace(/[^a-zA-Z0-9._-]/g, '_');
      const targetDir = join(process.cwd(), 'docs', 'guides');
      if (!existsSync(targetDir)) {
        mkdirSync(targetDir, { recursive: true });
      }
      const rawBase64 = dto.fileBase64.replace(/^data:application\/pdf;base64,/, '');
      writeFileSync(join(targetDir, safeName), Buffer.from(rawBase64, 'base64'));
      finalUrl = `https://info-api.infobrasilsistemas.com.br/integration/guides/${safeName}`;
    }

    if (!finalUrl) {
      throw new BadRequestException('É necessário informar a URL ou anexar o arquivo PDF.');
    }

    return this.prisma.integrationGuide.create({
      data: {
        title: dto.title,
        code: dto.code || null,
        description: dto.description,
        category: dto.category,
        publicUrl: finalUrl,
        active: dto.active !== undefined ? dto.active : true,
      },
    });
  }

  async updateGuide(
    id: string,
    dto: {
      title?: string;
      code?: string;
      description?: string;
      category?: string;
      publicUrl?: string;
      active?: boolean;
      fileName?: string;
      fileBase64?: string;
    },
  ) {
    let finalUrl = dto.publicUrl;

    if (dto.fileBase64 && dto.fileName) {
      const safeName = basename(dto.fileName).replace(/[^a-zA-Z0-9._-]/g, '_');
      const targetDir = join(process.cwd(), 'docs', 'guides');
      if (!existsSync(targetDir)) {
        mkdirSync(targetDir, { recursive: true });
      }
      const rawBase64 = dto.fileBase64.replace(/^data:application\/pdf;base64,/, '');
      writeFileSync(join(targetDir, safeName), Buffer.from(rawBase64, 'base64'));
      finalUrl = `https://info-api.infobrasilsistemas.com.br/integration/guides/${safeName}`;
    }

    return this.prisma.integrationGuide.update({
      where: { id },
      data: {
        ...(dto.title !== undefined && { title: dto.title }),
        ...(dto.code !== undefined && { code: dto.code }),
        ...(dto.description !== undefined && { description: dto.description }),
        ...(dto.category !== undefined && { category: dto.category }),
        ...(finalUrl !== undefined && { publicUrl: finalUrl }),
        ...(dto.active !== undefined && { active: dto.active }),
      },
    });
  }

  async deleteGuide(id: string) {
    return this.prisma.integrationGuide.delete({
      where: { id },
    });
  }
}


