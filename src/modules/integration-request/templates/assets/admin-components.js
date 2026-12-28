const translateAction = (key) => {
  const action = key.split('.').pop();
  return (
    {
      view: 'Ver',
      create: 'Criar',
      update: 'Edit',
      delete: 'Del',
      manage: 'Tudo',
      approve: 'Aprovar',
      reject: 'Recusar',
      read: 'Leitura',
    }[action] || action
  );
};

const translateStatus = (s) =>
  ({
    AWAITING_CONFIRMATION: 'AGUARDANDO CONFIRMAÇÃO',
    PENDING: 'PENDENTE',
    APPROVED: 'APROVADO',
    REJECTED: 'RECUSADO',
  })[s] || s;

// --- Components ---
const Components = {
  escapeHtml: (str) => {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  },

  toggleLogParams: (rowId) => {
    const detailsRow = document.getElementById(`details-${rowId}`);
    const iconChevron = document.getElementById(`icon-chevron-${rowId}`);
    if (!detailsRow) return;

    const isHidden = detailsRow.style.display === 'none' || detailsRow.style.display === '';
    detailsRow.style.display = isHidden ? 'table-row' : 'none';
    if (iconChevron) {
      iconChevron.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
    }
  },

  copyToClipboard: async (text, btnElement) => {
    try {
      if (!text) return;
      await navigator.clipboard.writeText(text);
      if (btnElement) {
        const originalContent = btnElement.innerHTML;
        btnElement.innerHTML = `<i class='bx bx-check' style='color: var(--primary);'></i> <span style='color: var(--primary); font-weight: 600;'>Copiado!</span>`;
        btnElement.style.borderColor = 'var(--primary)';
        setTimeout(() => {
          btnElement.innerHTML = originalContent;
          btnElement.style.borderColor = 'rgba(255,255,255,0.1)';
        }, 2000);
      }
    } catch (err) {
      console.error('Falha ao copiar para clipboard:', err);
    }
  },

  RequestCard: (req) => {
    const db = req.database || {};
    const contact = req.technicalContact || {};
    const isExpansion = req.requestType === 'SCOPE_EXPANSION';
    const requesterName = Components.escapeHtml(
      req.requesterUsername || req.requesterUser?.user || req.clientName,
    );
    const requesterEmail = Components.escapeHtml(
      req.requesterUser?.email || contact.email || 'E-mail não informado',
    );
    const requesterRole = req.requesterUser?.role?.name
      ? Components.escapeHtml(req.requesterUser.role.name)
      : null;
    const requestedScopesHtml = (req.scopes || [])
      .map(
        (s) =>
          `<span class="tag-pill" style="background: rgba(59, 130, 246, 0.14); border-color: rgba(59, 130, 246, 0.35); color: #93c5fd;"><strong>${Components.escapeHtml(s.resource)}:</strong> ${(s.actions || []).map(translateAction).join(', ')}</span>`,
      )
      .join('');
    return `
            <div class="card">
                <div style="display: flex; justify-content: space-between; margin-bottom: 16px;">
                    <div>
                        <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 6px;">
                            <span class="status ${req.status.toLowerCase()}">${translateStatus(req.status)}</span>
                            ${
                              isExpansion
                                ? `<span style="font-size: 0.72rem; font-weight: 700; padding: 3px 8px; border-radius: 6px; background: rgba(59, 130, 246, 0.18); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.4);">EXPANSÃO DE ESCOPO</span>`
                                : ''
                            }
                        </div>
                        ${
                          req.status === 'REJECTED' && req.rejectionReason
                            ? `
                            <div class="rejection-box">
                                <strong class="rejection-box-title">Motivo da Recusa</strong> 
                                ${req.rejectionReason}
                            </div>
                        `
                            : ''
                        }
                    </div>
                    <small style="color: var(--text-muted)">${new Date(req.createdAt).toLocaleDateString()}</small>
                </div>
                ${
                  isExpansion
                    ? `
                    <h3 style="margin-bottom: 4px;">${requesterName}</h3>
                    <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 14px;">
                        ${requesterEmail}${requesterRole ? ` • Cargo atual: <strong>${requesterRole}</strong>` : ''}
                    </p>
                    <div style="margin-bottom: 14px;">
                        <small style="font-weight: 700; color: var(--text-muted); display: block; margin-bottom: 6px;">ESCOPOS SOLICITADOS</small>
                        <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                            ${requestedScopesHtml}
                        </div>
                    </div>
                    `
                    : `<h3 style="margin-bottom: 4px;">${req.clientName}</h3>`
                }
                <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">${req.cnpj || 'Sem CNPJ'}</p>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div style="min-width: 0; overflow-wrap: anywhere;">
                        <small style="font-weight: 700; color: var(--text-muted); display: block; margin-bottom: 4px;">RESPONSÁVEL</small>
                        <p style="font-size: 0.9rem; font-weight: 600; overflow-wrap: anywhere;">${req.responsiblePerson?.name || 'N/A'}</p>
                        <p style="font-size: 0.85rem; color: var(--text-muted); overflow-wrap: anywhere;">${req.responsiblePerson?.email || ''}</p>
                        <p style="font-size: 0.85rem; color: var(--text-muted); overflow-wrap: anywhere;">${req.responsiblePerson?.phone || ''}</p>
                    </div>
                    <div style="min-width: 0; overflow-wrap: anywhere;">
                        <small style="font-weight: 700; color: var(--text-muted); display: block; margin-bottom: 4px;">CONTATO TÉCNICO</small>
                        <p style="font-size: 0.9rem; font-weight: 600; overflow-wrap: anywhere;">${contact.name || 'N/A'}</p>
                        <p style="font-size: 0.85rem; color: var(--text-muted); overflow-wrap: anywhere;">${contact.email || ''}</p>
                        <p style="font-size: 0.85rem; color: var(--text-muted); overflow-wrap: anywhere;">${contact.phone || ''}</p>
                    </div>
                </div>

                <button class="accordion-btn" onclick="UI.toggleDetails('${req.id}')">
                    Ver Detalhes <span>+</span>
                </button>

                <div id="details-${req.id}" class="accordion-content hidden">
                <div style="margin-bottom: 12px;">
                    <small style="font-weight: 700; color: var(--text-muted); display: block; margin-bottom: 4px;">OBJETIVO</small>
                    <p class="objective-box">${req.objective}</p>
                </div>
                    <div class="details-grid">
                        <div class="detail-box"><label>Razão Social</label><p>${req.legalName}</p></div>
                        <div class="detail-box"><label>Hospedagem</label><p>${req.hostingType === 'DATACENTER' ? 'DataCenter' : 'Servidor Cliente'}</p></div>
                        <div class="detail-box"><label>IP Fixo</label><p>${req.fixedIp || 'N/A'}</p></div>
                    </div>
                    <div style="margin-bottom: 12px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                            <small style="font-weight: 700; color: var(--text-muted);">BANCO DE DADOS / URL</small>
                            ${req.cnpj ? `
                                <button type="button" class="btn-icon" onclick="Data.syncSingleRequest('${req.id}')" title="Sincronizar dados deste banco pelo CNPJ" style="background: none; border: none; cursor: pointer; color: var(--primary); display: flex; align-items: center; gap: 4px; font-size: 0.75rem; padding: 2px 4px;">
                                    <i class='bx bx-sync' style="font-size: 1rem;"></i> Sync
                                </button>
                            ` : ''}
                        </div>
                        <p style="font-size: 0.8rem; font-family: monospace; background: rgba(0,0,0,0.25); padding: 8px 10px; border-radius: 6px; border: 1px solid var(--border); word-break: break-all; margin: 0;">
                            ${db.host && db.host !== 'DATACENTER' ? `${db.host}/${db.port}:${db.database}` : `${db.host || 'N/A'}:${db.port || 0} / ${db.database || 'N/A'}`}
                        </p>
                    </div>
                    <div>
                        <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 8px;">
                            ${req.modules.map((m) => `<span class="tag-pill">${m}</span>`).join('')}
                        </div>
                        <div style="font-size: 0.75rem;">
                            ${req.scopes.map((s) => `<strong>${s.resource}:</strong> ${s.actions.map(translateAction).join(', ')}`).join(' | ')}
                        </div>
                    </div>
                </div>

                <div style="display: flex; gap: 8px; margin-top: 20px;">
                    <button class="btn btn-primary btn-sm" style="flex: 1" 
                        ${req.status === 'AWAITING_CONFIRMATION' || req.status === 'APPROVED' || req.status === 'REJECTED' ? 'disabled title="Aguardando confirmação de e-mail"' : ''}
                        onclick="Data.updateRequestStatus('${req.id}', 'APPROVED')">Aprovar</button>
                    <button class="btn btn-outline btn-sm" style="flex: 1" 
                        ${req.status === 'AWAITING_CONFIRMATION' || req.status === 'APPROVED' || req.status === 'REJECTED' ? 'disabled title="Aguardando confirmação de e-mail"' : ''}
                        onclick="UI.promptRejection('${req.id}')">Recusar</button>
                    <button 
                        ${req.status === 'AWAITING_CONFIRMATION' || req.status === 'APPROVED' ? 'disabled' : ''}
                        class="btn btn-danger btn-sm" onclick="Data.deleteRequest('${req.id}')">&times;</button>
                </div>
            </div>
        `;
  },
  UserRow: (u) => {
    const inv = u.invitation;
    const hasInvite = !!inv;
    const isExpired =
      hasInvite && new Date(inv.expiresAt) < new Date() && !inv.acceptedAt;

    console.log('UserRow data:', u);

    return `
        <tr class="user-main-row">
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    ${
                      hasInvite
                        ? `
                        <button class="btn-icon" onclick="UI.toggleInvite('${u.id}')" id="btn-exp-${u.id}">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="transition: transform 0.2s;" id="svg-exp-${u.id}">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </button>
                    `
                        : '<div style="width: 24px;"></div>'
                    }
                    <span style="font-weight: 600;">${u.user}</span>
                </div>
            </td>
            <td style="color: var(--text-muted); font-size: 0.9rem;">${u.email || '-'}</td>
            <td>${u.role ? u.role.name : '<span style="color: var(--text-muted)">Nenhuma</span>'}</td>
            <td>
                <span class="plan-badge ${u.plan?.name?.toLowerCase() || 'free'}">
                    ${u.plan ? u.plan.name : 'Free'}
                </span>
            </td>
            <td>Loja ${u.storeId}</td>
            <td><span style="color: ${u.status ? 'var(--success)' : 'var(--danger)'}">${u.status ? 'Ativo' : 'Inativo'}</span></td>
            <td>
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-outline btn-sm" onclick="UI.openUserModal('${u.id}')">Editar</button>
                    <button id="btn-export-user-${u.id}" class="btn btn-outline btn-sm" onclick="UI.openDossierRangeModal('${u.id}', '${u.user}')" title="Exportar Dossiê do Cliente (PDF)" style="display: inline-flex; align-items: center; justify-content: center; padding: 4px 8px;">
                        <i class='bx bxs-file-pdf' style="font-size: 1.1rem; color: #f59e0b;"></i>
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="Data.deleteUser('${u.id}')">Excluir</button>
                </div>
            </td>
        </tr>
        ${
          hasInvite
            ? `
        <tr id="inv-row-${u.id}" class="invite-details-row hidden">
            <td colspan="7" class="invite-details-box">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <div>
                        <div style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 8px;">Detalhes do Convite</div>
                        <div style="display: grid; grid-template-columns: auto auto; gap: 16px 32px;">
                            <div>
                                <span class="label">Token:</span>
                                <code class="code-snippet">${inv.token}</code>
                            </div>
                            <div>
                                <span class="label">Expiração:</span>
                                <span style="font-size: 0.85rem;">${new Date(inv.expiresAt).toLocaleString()}</span>
                            </div>
                            <div>
                                <span class="label">Criado em:</span>
                                <span style="font-size: 0.85rem;">${new Date(inv.createdAt).toLocaleString()}</span>
                            </div>
                            <div>
                                <span class="label">Aceito em:</span>
                                <span style="font-size: 0.85rem;">${inv.acceptedAt ? new Date(inv.acceptedAt).toLocaleString() : 'Pendente'}</span>
                            </div>
                        </div>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        ${!inv.acceptedAt ? `<button class="btn btn-outline btn-sm" onclick="Data.resendInvite('${inv.id}')">Reenviar E-mail</button>` : ''}
                        ${!inv.acceptedAt ? `<button class="btn btn-danger btn-sm" onclick="Data.deleteInvite('${inv.id}')">Revogar Convite</button>` : ''}
                        <button class="btn btn-outline btn-sm" title="Copiar link de convite" onclick="UI.copyInvitationLink(event, '${inv.token}')">
                            <i class='bx bx-copy-alt'></i> Copiar Link
                        </button>
                    </div>
                </div>
            </td>
        </tr>
        `
            : ''
        }
    `;
  },
  UserTable: (users) => `
        <div class="card">
            <div class="card-header">
                <h2>Gestão de Usuários</h2>
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-outline" onclick="Data.fetchUsers()" title="Atualizar dados"><i class='bx bx-refresh'></i></button>
                    <button class="btn btn-primary" onclick="UI.openUserModal()">+ Novo Usuário</button>
                </div>
            </div>
            <div class="table-container">
                <table>
                    <thead><tr><th>Usuário</th><th>E-mail</th><th>Perfil de acesso</th><th>Plano</th><th>Loja</th><th>Status</th><th>Ações</th></tr></thead>
                    <tbody id="users-table-body">${users.map(Components.UserRow).join('')}</tbody>
                </table>
            </div>
        </div>
    `,
  RoleRow: (r) => `
        <tr>
            <td style="font-weight: 600;">${r.name}</td>
            <td>${r.description || '-'}</td>
            <td>${r._count.users} usuários</td>
            <td>
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-outline btn-sm" onclick="UI.openRoleModal('${r.id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="Data.deleteRole('${r.id}')">Excluir</button>
                </div>
            </td>
        </tr>
    `,
  RoleTable: (roles) => `
        <div class="card">
            <div class="card-header">
                <h2>Gestão de Perfis de Acesso</h2>
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-outline" onclick="Data.fetchRoles()" title="Atualizar dados"><i class='bx bx-refresh'></i></button>
                    <button class="btn btn-primary" onclick="UI.openRoleModal()">+ Novo Perfil</button>
                </div>
            </div>
            <div class="table-container">
                <table>
                    <thead><tr><th>Nome</th><th>Descrição</th><th>Usuários</th><th>Ações</th></tr></thead>
                    <tbody id="roles-table-body">${roles.map(Components.RoleRow).join('')}</tbody>
                </table>
            </div>
        </div>
    `,
  CredRow: (c) => `
        <tr>
            <td style="font-weight: 600;">${c.host}</td>
            <td>${c.database}</td>
            <td>${c.port}</td>
            <td>${c.user}</td>
            <td>${c.dbId}</td>
            <td>
                <div style="display: flex; gap: 8px;">
                    <button id="btn-test-${c.id}" class="btn btn-outline btn-sm" onclick="Data.testCred('${c.id}')">Testar conexão</button>
                    <button class="btn btn-outline btn-sm" onclick="UI.openCredModal('${c.id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="Data.deleteCred('${c.id}')">Excluir</button>
                </div>
            </td>
        </tr>
    `,
  CredTable: (creds) => `
        <div class="card">
            <div class="card-header">
                <h2>Credenciais de Banco</h2>
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-outline" onclick="Data.fetchCreds()" title="Atualizar dados"><i class='bx bx-refresh'></i></button>
                    <button class="btn btn-primary" onclick="UI.openCredModal()">+ Nova Credencial</button>
                </div>
            </div>
            <div class="table-container">
                <table>
                    <thead><tr><th>Host</th><th>Database</th><th>Porta</th><th>Usuário</th><th>DB ID</th><th>Ações</th></tr></thead>
                    <tbody id="creds-table-body">${creds.map(Components.CredRow).join('')}</tbody>
                </table>
            </div>
            </div>
        </div>
    `,
  AnnouncementRow: (ann) => {
    const typeLabels = {
      INFO: { label: 'Informativo', class: 'info', icon: 'bx-info-circle' },
      WARNING: { label: 'Aviso', class: 'warning', icon: 'bx-error' },
      ALERT: { label: 'Alerta', class: 'alert', icon: 'bx-alarm' },
      DOC: { label: 'Doc', class: 'doc', icon: 'bx-book' },
    };
    const type = typeLabels[ann.type] || typeLabels.INFO;

    const checkboxHtml = ann.newsletterId
      ? `<span class="tag-pill" style="font-size:0.75rem; background: rgba(59, 130, 246, 0.1); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.2); padding: 2px 6px; border-radius: 4px;" title="Enviado na Newsletter #${ann.newsletterId}">News #${ann.newsletterId}</span>`
      : `<input type="checkbox" class="ann-checkbox" value="${ann.id}" onchange="UI.updateNewsletterButtonState()" style="width: 16px; height: 16px; cursor: pointer; accent-color: var(--primary);">`;

    return `
        <tr>
            <td style="width: 50px; text-align: center;">${checkboxHtml}</td>
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div class="ann-type-icon ${type.class}"><i class='bx ${type.icon}'></i></div>
                    <span style="font-weight: 600; font-size: 0.9rem;">${ann.text.length > 50 ? ann.text.substring(0, 50) + '...' : ann.text}</span>
                </div>
            </td>
            <td><span class="status ${type.class}">${type.label}</span></td>
            <td>
                <div style="font-size: 0.8rem; color: var(--text-muted);">
                    ${ann.startDate ? `De: ${new Date(ann.startDate).toLocaleDateString()}<br>` : ''}
                    ${ann.endDate ? `Até: ${new Date(ann.endDate).toLocaleDateString()}` : ann.startDate ? '' : 'Sempre ativo'}
                </div>
            </td>
            <td>
                <div style="display: flex; align-items: center; gap: 5px; font-weight: 600; color: var(--primary);">
                    <i class='bx bx-show'></i> ${ann._count?.views || 0}
                </div>
            </td>
            <td><span style="color: ${ann.active ? 'var(--success)' : 'var(--danger)'}">${ann.active ? 'Sim' : 'Não'}</span></td>
            <td>
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-outline btn-sm" onclick="UI.openAnnouncementModal('${ann.id}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="Data.deleteAnnouncement('${ann.id}')">Excluir</button>
                </div>
            </td>
        </tr>
        `;
  },
  AnnouncementTable: (anns) => `
        <div class="card">
            <div class="card-header" style="flex-wrap: wrap; gap: 12px;">
                <h2>Gestão de Avisos do Sistema</h2>
                <div style="display: flex; gap: 8px; align-items: center;">
                    <button id="btn-prep-newsletter" class="btn btn-outline btn-sm" style="display: none; color: var(--primary); border-color: var(--primary);" onclick="UI.openNewsletterModal()">
                        <i class='bx bx-envelope' style="font-size: 1.1rem; vertical-align: middle;"></i> Preparar para Newsletter
                    </button>
                    <button class="btn btn-outline" onclick="Data.fetchAnnouncements()" title="Atualizar dados"><i class='bx bx-refresh'></i></button>
                    <button class="btn btn-primary" onclick="UI.openAnnouncementModal()">+ Novo Aviso</button>
                </div>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th style="width: 50px; text-align: center;">
                                <input type="checkbox" id="select-all-anns" onchange="UI.selectAllAnnouncements(this)" style="width: 16px; height: 16px; cursor: pointer; accent-color: var(--primary);">
                            </th>
                            <th>Conteúdo</th>
                            <th>Tipo</th>
                            <th>Validade</th>
                            <th>Vistos</th>
                            <th>Ativo</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody id="anns-table-body">${anns.map(Components.AnnouncementRow).join('')}</tbody>
                </table>
            </div>
        </div>
    `,
  RequestFilterTabs: (activeFilter = 'ALL') => {
    const tabs = [
      { id: 'ALL', label: 'Todas', icon: 'bx-list-ul' },
      { id: 'PENDING', label: 'Pendentes', icon: 'bx-time-five' },
      {
        id: 'AWAITING_CONFIRMATION',
        label: 'Aguardando E-mail',
        icon: 'bx-envelope',
      },
      { id: 'APPROVED', label: 'Aprovadas', icon: 'bx-check-circle' },
      { id: 'REJECTED', label: 'Recusadas', icon: 'bx-x-circle' },
    ];

    return `
            <div class="filter-tabs-wrapper" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem;">
                <div class="filter-tabs" style="display: flex; gap: 10px; overflow-x: auto; padding-bottom: 5px;">
                    ${tabs
                      .map(
                        (t) => `
                        <button class="filter-tab ${activeFilter === t.id ? 'active' : ''}" 
                                onclick="switchRequestFilter('${t.id}')"
                                style="
                                    display: flex; 
                                    align-items: center; 
                                    gap: 8px; 
                                    padding: 8px 16px; 
                                    border-radius: 10px; 
                                    border: 1px solid ${activeFilter === t.id ? 'var(--primary)' : 'var(--border)'}; 
                                    background: ${activeFilter === t.id ? 'rgba(16, 185, 129, 0.1)' : 'var(--card-bg)'}; 
                                    color: ${activeFilter === t.id ? 'var(--primary)' : 'var(--text-muted)'}; 
                                    cursor: pointer;
                                    white-space: nowrap;
                                    font-size: 0.9rem;
                                    font-weight: 500;
                                    transition: all 0.2s;
                                ">
                            <i class='bx ${t.icon}'></i>
                            ${t.label}
                        </button>
                    `,
                      )
                      .join('')}
                </div>
                <div style="display: flex; gap: 8px;">
                    <button id="btn-sync-requests-db" class="btn btn-outline" onclick="Data.syncRequestsDatabase()" title="Sincronizar URLs/Banco por CNPJ (CSV)" style="padding: 8px 14px; border-radius: 10px; display: inline-flex; align-items: center; gap: 6px; font-size: 0.85rem;">
                        <i class='bx bx-sync' style="font-size: 1.2rem; color: var(--primary);"></i>
                        Sincronizar URLs
                    </button>
                    <button class="btn btn-outline" onclick="Data.fetchRequests()" title="Atualizar solicitações" style="padding: 10px; border-radius: 10px;">
                        <i class='bx bx-refresh' style="font-size: 1.2rem;"></i>
                    </button>
                </div>
            </div>
        `;
  },
  RequestSubTabs: (activeSubTab) => `
    <div style="display: flex; gap: 8px; margin-bottom: 1.5rem; background: rgba(0, 0, 0, 0.25); padding: 6px; border-radius: 12px; border: 1px solid var(--border); width: fit-content;">
        <button onclick="switchRequestSubTab('access')" 
                style="display: flex; align-items: center; gap: 8px; padding: 8px 18px; border-radius: 8px; border: none; font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: all 0.2s;
                background: ${activeSubTab === 'access' ? 'var(--primary)' : 'transparent'};
                color: ${activeSubTab === 'access' ? '#000' : 'var(--text-muted)'};">
            <i class='bx bx-key' style="font-size: 1.1rem;"></i>
            Acessos
        </button>
        <button onclick="switchRequestSubTab('features')" 
                style="display: flex; align-items: center; gap: 8px; padding: 8px 18px; border-radius: 8px; border: none; font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: all 0.2s;
                background: ${activeSubTab === 'features' ? 'var(--primary)' : 'transparent'};
                color: ${activeSubTab === 'features' ? '#000' : 'var(--text-muted)'};">
            <i class='bx bx-bulb' style="font-size: 1.1rem;"></i>
            Funcionalidades
        </button>
    </div>
  `,
  FeatureRequestFilterTabs: (activeFilter) => {
    const tabs = [
      { id: 'ALL', label: 'Todas', icon: 'bx-list-ul' },
      { id: 'PENDING', label: 'Pendentes', icon: 'bx-time' },
      { id: 'ANSWERED', label: 'Respondidas', icon: 'bx-reply' },
      { id: 'RESOLVED', label: 'Resolvidas', icon: 'bx-check-double' },
    ];
    return `
      <div class="filter-tabs-wrapper" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 10px;">
          <div class="filter-tabs" style="display: flex; gap: 10px; overflow-x: auto; padding-bottom: 5px;">
              ${tabs.map(t => `
                  <button class="filter-tab ${activeFilter === t.id ? 'active' : ''}" 
                          onclick="switchFeatureFilter('${t.id}')"
                          style="
                              display: flex; 
                              align-items: center; 
                              gap: 8px; 
                              padding: 8px 16px; 
                              border-radius: 10px; 
                              border: 1px solid ${activeFilter === t.id ? 'var(--primary)' : 'var(--border)'}; 
                              background: ${activeFilter === t.id ? 'rgba(16, 185, 129, 0.1)' : 'var(--card-bg)'}; 
                              color: ${activeFilter === t.id ? 'var(--primary)' : 'var(--text-muted)'}; 
                              cursor: pointer;
                              white-space: nowrap;
                              font-size: 0.9rem;
                              font-weight: 500;
                              transition: all 0.2s;
                          ">
                      <i class='bx ${t.icon}'></i>
                      ${t.label}
                  </button>
              `).join('')}
          </div>
          <div style="display: flex; gap: 8px;">
              <button class="btn btn-outline" onclick="Data.fetchFeatureRequests()" title="Atualizar solicitações" style="padding: 10px 14px; border-radius: 10px; display: flex; align-items: center; gap: 6px;">
                  <i class='bx bx-refresh' style="font-size: 1.2rem;"></i> Atualizar
              </button>
          </div>
      </div>
    `;
  },
  FeatureRequestRow: (req) => {
    const ticketNum = req.ticketNumber || ('#' + (req.id ? req.id.slice(0, 8).toUpperCase() : ''));
    const isResolved = req.status === 'RESOLVED';
    const isAnswered = req.status === 'ANSWERED';

    let statusBadge;
    if (isResolved) {
      statusBadge = `<span style="background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.4); padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 700; display: inline-flex; align-items: center; gap: 4px;"><i class='bx bx-check-double'></i> Resolvido</span>`;
    } else if (isAnswered) {
      statusBadge = `<span style="background: rgba(59, 130, 246, 0.15); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.3); padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; display: inline-flex; align-items: center; gap: 4px;"><i class='bx bx-reply'></i> Respondida</span>`;
    } else {
      statusBadge = `<span style="background: rgba(245, 158, 11, 0.15); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.3); padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; display: inline-flex; align-items: center; gap: 4px;"><i class='bx bx-time'></i> Pendente</span>`;
    }

    const dateFormatted = new Date(req.createdAt).toLocaleString('pt-BR', {
      day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    const clientDisplay = req.user ? `${req.user.user} ${req.user.email ? `<small style="display: block; color: var(--text-muted); font-size: 0.8rem;">${req.user.email}</small>` : ''}` : 'Usuário desconhecido';

    const shortText = req.requestText.length > 100 ? req.requestText.slice(0, 100) + '...' : req.requestText;

    return `
      <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
          <td style="white-space: nowrap;"><span style="font-family: monospace; font-weight: 700; color: #fff; background: rgba(255, 255, 255, 0.08); padding: 2px 7px; border-radius: 4px; font-size: 0.85rem;">${ticketNum}</span></td>
          <td style="white-space: nowrap; font-size: 0.85rem; color: var(--text-muted);">${dateFormatted}</td>
          <td style="font-weight: 600; color: #fff;">${clientDisplay}</td>
          <td style="max-width: 300px; font-size: 0.9rem; color: #e2e8f0; line-height: 1.4;">${shortText}</td>
          <td style="text-align: center;">${statusBadge}</td>
          <td style="white-space: nowrap; text-align: right;">
              <button class="btn btn-outline btn-sm" onclick="UI.openFeatureResponseModal('${req.id}')" style="display: inline-flex; align-items: center; gap: 5px;">
                  <i class='bx bx-conversation'></i> Conversa
              </button>
          </td>
      </tr>
    `;
  },
  FeatureRequestTable: (requests) => `
    <div class="card">
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th style="width: 110px;">Ticket</th>
                        <th style="width: 140px;">Data / Hora</th>
                        <th style="width: 200px;">Cliente Solicitante</th>
                        <th>Solicitação</th>
                        <th style="width: 140px; text-align: center;">Status</th>
                        <th style="width: 120px; text-align: right;">Ação</th>
                    </tr>
                </thead>
                <tbody>
                    ${requests.length > 0 
                      ? requests.map(Components.FeatureRequestRow).join('') 
                      : '<tr><td colspan="6" style="text-align: center; padding: 3rem; color: var(--text-muted);">Nenhuma solicitação de funcionalidade encontrada com este filtro.</td></tr>'}
                </tbody>
            </table>
        </div>
    </div>
  `,
  FeatureRequestModal: (req) => {
    const ticketNum = req.ticketNumber || ('#' + (req.id ? req.id.slice(0, 8).toUpperCase() : ''));
    const isResolved = req.status === 'RESOLVED';
    const isAnswered = req.status === 'ANSWERED';
    const clientName = req.user?.user || 'Cliente';
    const clientEmail = req.user?.email || 'Sem e-mail cadastrado';
    const dateFormatted = new Date(req.createdAt).toLocaleString('pt-BR');

    let statusBadge;
    if (isResolved) {
      statusBadge = `<span style="background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.4); padding: 3px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: 700; display: inline-flex; align-items: center; gap: 4px;"><i class='bx bx-check-double'></i> Resolvido (Fechado)</span>`;
    } else if (isAnswered) {
      statusBadge = `<span style="background: rgba(59, 130, 246, 0.15); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.3); padding: 3px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; display: inline-flex; align-items: center; gap: 4px;"><i class='bx bx-reply'></i> Respondida</span>`;
    } else {
      statusBadge = `<span style="background: rgba(245, 158, 11, 0.15); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.3); padding: 3px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; display: inline-flex; align-items: center; gap: 4px;"><i class='bx bx-time'></i> Pendente</span>`;
    }

    // Histórico de mensagens da conversa
    let conversationHtml = '';
    if (req.messages && req.messages.length > 0) {
      conversationHtml = req.messages.map(msg => {
        const isStaff = msg.sender?.role?.name === 'Admin' || (msg.senderId !== req.userId);
        const senderLabel = isStaff ? (msg.sender?.user || 'Equipe Suporte') : clientName;
        const msgDate = new Date(msg.createdAt).toLocaleString('pt-BR');

        return `
          <div style="margin-bottom: 12px; padding: 12px 14px; border-radius: 8px; ${isStaff ? 'background: rgba(16, 185, 129, 0.08); border-left: 3px solid var(--primary);' : 'background: rgba(255, 255, 255, 0.04); border-left: 3px solid #64748b;'}">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; font-size: 0.8rem;">
              <strong style="color: ${isStaff ? 'var(--primary)' : '#e2e8f0'}; display: flex; align-items: center; gap: 5px;">
                <i class='bx ${isStaff ? 'bx-check-shield' : 'bx-user'}'></i> ${senderLabel} ${isStaff ? '<span style="font-size: 0.7rem; font-weight: normal; opacity: 0.8;">(Staff)</span>' : ''}
              </strong>
              <span style="color: var(--text-muted); font-size: 0.75rem;">${msgDate}</span>
            </div>
            <div style="font-size: 0.9rem; color: #f1f5f9; white-space: pre-wrap; line-height: 1.5;">${msg.message}</div>
          </div>
        `;
      }).join('');
    } else if (isAnswered && req.responseText) {
      conversationHtml = `
        <div style="margin-bottom: 12px; padding: 12px 14px; border-radius: 8px; background: rgba(16, 185, 129, 0.08); border-left: 3px solid var(--primary);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; font-size: 0.8rem;">
            <strong style="color: var(--primary); display: flex; align-items: center; gap: 5px;">
              <i class='bx bx-check-shield'></i> Resposta da Equipe
            </strong>
            <span style="color: var(--text-muted); font-size: 0.75rem;">${req.answeredAt ? new Date(req.answeredAt).toLocaleString('pt-BR') : ''}</span>
          </div>
          <div style="font-size: 0.9rem; color: #f1f5f9; white-space: pre-wrap; line-height: 1.5;">${req.responseText}</div>
        </div>
      `;
    }

    return `
      <div class="modal-header" style="display: flex; justify-content: space-between; align-items: center; padding: 1.2rem 1.5rem; border-bottom: 1px solid var(--border);">
          <div style="display: flex; align-items: center; gap: 10px;">
              <span style="font-family: monospace; font-size: 1.1rem; font-weight: 800; color: #fff; background: rgba(255, 255, 255, 0.1); padding: 4px 10px; border-radius: 6px;">${ticketNum}</span>
              <h3 style="margin: 0; color: #fff; font-size: 1.2rem; display: flex; align-items: center; gap: 8px;">
                  Conversa da Solicitação
              </h3>
              ${statusBadge}
          </div>
          <button onclick="UI.closeModal()" style="background: none; border: none; font-size: 1.5rem; color: var(--text-muted); cursor: pointer;">&times;</button>
      </div>
      <div style="padding: 1.5rem; max-height: 75vh; overflow-y: auto;">
          <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border); border-radius: 8px; padding: 12px 16px; margin-bottom: 1.2rem;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.85rem;">
                  <span style="color: var(--text-muted);">Solicitante: <strong style="color: #fff;">${clientName}</strong> (${clientEmail})</span>
                  <span style="color: var(--text-muted);">${dateFormatted}</span>
              </div>
              <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); font-weight: 600; margin-top: 8px;">Demanda Inicial:</div>
              <div style="font-size: 0.95rem; color: #f1f5f9; white-space: pre-wrap; line-height: 1.5; margin-top: 4px; background: rgba(0, 0, 0, 0.25); padding: 10px; border-radius: 6px;">${req.requestText}</div>
          </div>

          <div style="margin-bottom: 1.2rem;">
              <h4 style="color: var(--text-muted); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px; display: flex; align-items: center; gap: 6px;">
                  <i class='bx bx-chat'></i> Histórico da Conversa
              </h4>
              <div style="display: flex; flex-direction: column;">
                  ${conversationHtml || '<div style="font-size: 0.85rem; color: var(--text-muted); padding: 10px; text-align: center;">Nenhuma resposta enviada ainda nesta solicitação.</div>'}
              </div>
          </div>

          ${isResolved ? `
              <div style="background: rgba(16, 185, 129, 0.1); border: 1px dashed rgba(16, 185, 129, 0.4); border-radius: 8px; padding: 16px; text-align: center; color: #34d399;">
                  <i class='bx bx-check-double' style="font-size: 2rem; display: block; margin-bottom: 6px;"></i>
                  <strong>Ticket Resolvido e Fechado</strong>
                  <p style="margin: 4px 0 0 0; font-size: 0.85rem; color: #cbd5e1;">Este ticket foi formalmente concluído${req.resolvedAt ? ' em ' + new Date(req.resolvedAt).toLocaleString('pt-BR') : ''}. Novas respostas estão bloqueadas.</p>
              </div>
          ` : `
              <form onsubmit="UI.submitFeatureResponse(event, '${req.id}')" style="margin-top: 1.2rem; border-top: 1px solid var(--border); padding-top: 1.2rem;">
                  <div class="form-group" style="margin-bottom: 1.2rem;">
                      <label for="feature-response-input" style="display: block; font-weight: 600; color: #fff; margin-bottom: 6px;">
                          Enviar Mensagem / Resposta
                      </label>
                      <textarea id="feature-response-input" rows="4" required minlength="1" maxlength="5000"
                          placeholder="Digite aqui sua mensagem na conversa do ticket..."
                          style="width: 100%; box-sizing: border-box; background: rgba(0, 0, 0, 0.25); border: 1px solid var(--border); border-radius: 8px; padding: 12px; color: #fff; font-family: inherit; font-size: 0.95rem; resize: vertical; line-height: 1.5; outline: none;"></textarea>
                      <small style="color: var(--text-muted); display: block; margin-top: 4px;">
                          ✉ Uma notificação com o link da solicitação será disparada por e-mail para ${clientEmail}.
                      </small>
                  </div>

                  <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
                      <button type="button" class="btn" onclick="UI.resolveFeatureTicket('${req.id}')" style="background: #10b981; color: white; display: inline-flex; align-items: center; gap: 6px; font-weight: 600;">
                          <i class='bx bx-check-double'></i> <span>Marcar como Resolvido (Fechar Ticket)</span>
                      </button>
                      <div style="display: flex; gap: 8px;">
                          <button type="button" class="btn btn-outline" onclick="UI.closeModal()">Fechar</button>
                          <button type="submit" id="btn-save-feature-resp" class="btn btn-primary" style="display: flex; align-items: center; gap: 6px;">
                              <i class='bx bx-send'></i> <span>Enviar Mensagem</span>
                          </button>
                      </div>
                  </div>
              </form>
          `}
      </div>
    `;
  },
  LinksGrid: () => `

    <div class="links-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; padding: 1rem 0;">
        <div class="card link-card" style="display: flex; flex-direction: column; gap: 1rem; padding: 2rem;">
            <div style="font-size: 2.5rem; color: var(--primary);"><i class='bx bx-file-blank'></i></div>
            <h3 style="margin: 0;">Formulário de Solicitação</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; flex-grow: 1;">Link direto para o formulário público de novas solicitações de integração.</p>
            <a href="/integration/form" target="_blank" class="btn btn-outline" style="text-align: center; text-decoration: none;">Abrir Formulário</a>
        </div>      
    
        <div class="card link-card" style="display: flex; flex-direction: column; gap: 1rem; padding: 2rem; transition: transform 0.3s;">
            <div style="font-size: 2.5rem; color: var(--primary);"><i class='bx bx-book-content'></i></div>
            <h3 style="margin: 0;">Documentação Técnica</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; flex-grow: 1;">Referência completa da API (Swagger). Endpoints, parâmetros e autenticação para desenvolvedores.</p>
            <a href="/docs" target="_blank" class="btn btn-outline" style="text-align: center; text-decoration: none;">Abrir Documentação</a>
        </div>

        <div class="card link-card" style="display: flex; flex-direction: column; gap: 1rem; padding: 2rem;">
            <div style="font-size: 2.5rem; color: var(--primary);"><i class='bx bx-rocket'></i></div>
            <h3 style="margin: 0;">Landing Page (Pública)</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; flex-grow: 1;">A vitrine do serviço. Ideal para apresentar a API para novos clientes e parceiros.</p>
            <a href="/integration" target="_blank" class="btn btn-outline" style="text-align: center; text-decoration: none;">Ver Landing Page</a>
        </div>

        <div class="card link-card" style="display: flex; flex-direction: column; gap: 1rem; padding: 2rem;">
            <div style="font-size: 2.5rem; color: var(--primary);"><i class='bx bx-user-pin'></i></div>
            <h3 style="margin: 0;">Portal do Cliente</h3>
                <p style="color: var(--text-muted); font-size: 0.9rem; flex-grow: 1;">Interface onde o cliente gerencia suas permissões, chaves de segurança e visualiza seu plano.</p>
                <a href="/integration/client" target="_blank" class="btn btn-outline" style="text-align: center; text-decoration: none;">Acessar Portal</a>
            </div>

            <div class="card link-card" style="display: flex; flex-direction: column; gap: 1rem; padding: 2rem;">
                <div style="font-size: 2.5rem; color: var(--primary);"><i class='bx bx-pulse'></i></div>
                <h3 style="margin: 0;">Página de Status</h3>
                <p style="color: var(--text-muted); font-size: 0.9rem; flex-grow: 1;">Monitoramento em tempo real da saúde dos servidores e serviços de integração.</p>
                <a href="https://stats.uptimerobot.com/zHdEriLG2n/802908478/" target="_blank" class="btn btn-outline" style="text-align: center; text-decoration: none;">Verificar Status</a>
            </div>


            <div class="card link-card" style="display: flex; flex-direction: column; gap: 1rem; padding: 2rem; border: 1px dashed var(--primary); background: rgba(16, 185, 129, 0.05);">
                <div style="font-size: 2.5rem; color: var(--primary);"><i class='bx bx-list-check'></i></div>
                <h3 style="margin: 0;">Changelog</h3>
                <p style="color: var(--text-muted); font-size: 0.9rem; flex-grow: 1;">Confira as últimas atualizações e melhorias em nossa API.</p>
                <a href="/changelog" target="_blank" class="btn btn-primary" style="text-align: center; text-decoration: none;">Ver Changelog</a>
            </div>

            <div class="card link-card" style="display: flex; flex-direction: column; gap: 1rem; padding: 2rem; border: 1px dashed var(--primary); background: rgba(16, 185, 129, 0.05);">
                <div style="font-size: 2.5rem; color: var(--primary);"><i class='bx bx-support'></i></div>
                <h3 style="margin: 0;">Suporte Interno</h3>
                <p style="color: var(--text-muted); font-size: 0.9rem; flex-grow: 1;">Dúvidas técnicas ou problemas com o painel administrativo? Acione o time de desenvolvimento.</p>
                <a href="mailto:suporte@infobrasilsistemas.com.br" class="btn btn-primary" style="text-align: center; text-decoration: none;">Enviar E-mail</a>
            </div>
        </div>
    `,

  DashboardTopUserRow: (u) => {
    const usagePercent = Math.min(100, Math.round((u.monthlyRequests / (u.planReqMonth || 1)) * 100));
    
    // Consumo por minuto
    const minRequests = u.minuteRequests || 0;
    const minLimit = u.planReqMin || 30;
    const minPercent = Math.min(100, Math.round((minRequests / minLimit) * 100));
    const minColor = minPercent >= 100 ? '#ef4444' : minPercent >= 80 ? '#f59e0b' : '#10b981';

    const statusBadge = u.status
      ? `<span class="tag-pill" style="background: rgba(16, 185, 129, 0.1); color: var(--success); border: 1px solid rgba(16, 185, 129, 0.2);">Ativo</span>`
      : `<span class="tag-pill" style="background: rgba(239, 68, 68, 0.1); color: var(--danger); border: 1px solid rgba(239, 68, 68, 0.2);">Inativo</span>`;

    return `
      <tr>
          <td style="padding: 10px;">
              <div style="display: flex; align-items: center; gap: 10px;">
                  <div style="width: 32px; height: 32px; background: var(--primary); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: 700; color: white; font-size: 0.85rem;">
                      ${(u.username || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div>
                      <div style="font-weight: 600; color: white;">${u.username}</div>
                      <div style="font-size: 0.75rem; color: var(--text-muted);">${u.email || 'Sem e-mail'}</div>
                  </div>
              </div>
          </td>
          <td style="padding: 10px;"><span class="tag-pill">${u.planName || 'Sem Plano'}</span></td>
          <td style="font-weight: 600; color: white; text-align: center; padding: 10px;">${u.totalRequests.toLocaleString()}</td>
          <td style="padding: 10px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                  <div style="flex-grow: 1; height: 8px; background: rgba(255,255,255,0.05); border-radius: 4px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
                      <div style="width: ${usagePercent}%; height: 100%; background: ${usagePercent > 80 ? 'var(--danger)' : 'var(--primary)'}; border-radius: 4px;"></div>
                  </div>
                  <span style="font-size: 0.8rem; font-weight: 600; color: ${usagePercent > 80 ? 'var(--danger)' : 'var(--text-muted)'}; min-width: 35px; text-align: right;">
                      ${usagePercent}%
                  </span>
              </div>
              <small style="font-size: 0.7rem; color: var(--text-muted); display: block; margin-top: 2px;">
                  ${u.monthlyRequests.toLocaleString()} / ${(u.planReqMonth || 0).toLocaleString()}
              </small>
          </td>
          <td style="padding: 10px; min-width: 125px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                  <svg width="22" height="22" viewBox="0 0 36 36" style="flex-shrink: 0; transform: rotate(-90deg);">
                      <!-- Trilha de fundo -->
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="4.5"></circle>
                      <!-- Preenchimento -->
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="${minColor}" stroke-width="4.5"
                              stroke-dasharray="${minPercent} ${100 - minPercent}"
                              stroke-linecap="round" style="transition: stroke-dasharray 0.3s ease;"></circle>
                  </svg>
                  <span style="font-size: 0.8rem; font-weight: 600; color: white; white-space: nowrap;">
                      ${minRequests.toLocaleString()} <span style="font-size: 0.72rem; color: var(--text-muted); font-weight: 400;">/ ${minLimit.toLocaleString()}</span>
                  </span>
              </div>
          </td>
          <td style="color: ${u.errorRate > 10 ? 'var(--danger)' : 'var(--success)'}; font-weight: 600; text-align: center; padding: 10px;">
              ${u.errorRate}%
          </td>
          <td style="padding: 10px;">${statusBadge}</td>
          <td style="padding: 10px; text-align: center;">
              <button id="btn-export-client-${u.userId}" class="btn btn-outline" onclick="Data.downloadClientDossier('${u.userId}', '${u.username}')" title="Exportar Dossiê do Cliente (PDF)" style="padding: 6px 10px; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center;">
                  <i class='bx bxs-file-pdf' style="font-size: 1.1rem; color: #f59e0b;"></i>
              </button>
          </td>
      </tr>
    `;
  },

  DashboardTopEndpointRow: (e) => {
    const methodColor = {
      GET: 'var(--primary)',
      POST: 'var(--success)',
      PATCH: 'var(--warning)',
      DELETE: 'var(--danger)',
    }[e.method] || 'var(--text-muted)';

    return `
      <tr>
          <td style="width: 80px; padding: 10px;"><span class="tag-pill" style="background: rgba(255,255,255,0.05); color: ${methodColor}; border: 1px solid ${methodColor}; font-weight: 700; width: 60px; text-align: center; display: inline-block;">${e.method}</span></td>
          <td style="font-family: monospace; font-size: 0.85rem; color: white; padding: 10px;">${e.path}</td>
          <td style="font-weight: 600; color: white; text-align: center; padding: 10px;">${e.totalRequests.toLocaleString()}</td>
          <td style="color: ${e.successRate > 90 ? 'var(--success)' : e.successRate > 75 ? 'var(--warning)' : 'var(--danger)'}; font-weight: 600; text-align: center; padding: 10px;">
              ${e.successRate}%
          </td>
          <td style="color: white; text-align: center; padding: 10px; font-family: monospace;">
              ${e.avgLatency ? e.avgLatency + ' ms' : '-'}
          </td>
          <td style="color: white; text-align: center; padding: 10px; font-family: monospace; font-weight: 600;">
              ${e.p95Latency ? e.p95Latency + ' ms' : '-'}
          </td>
      </tr>
    `;
  },

  DashboardRequestLogRow: (log, idx) => {
    const methodColor = {
      GET: 'var(--primary)',
      POST: 'var(--success)',
      PATCH: 'var(--warning)',
      DELETE: 'var(--danger)',
    }[log.method] || 'var(--text-muted)';

    const statusColor = log.status >= 500 ? 'var(--danger)' : log.status >= 400 ? 'var(--warning)' : 'var(--success)';
    const dateStr = new Date(log.timestamp).toLocaleString('pt-BR');

    // Decomposição estrutural da URL (Abordagem C)
    const fullPath = log.path || '';
    const qIndex = fullPath.indexOf('?');
    const pathname = qIndex !== -1 ? fullPath.slice(0, qIndex) : fullPath;
    const queryString = qIndex !== -1 ? fullPath.slice(qIndex + 1) : '';

    let paramsList = [];
    if (queryString) {
      try {
        const searchParams = new URLSearchParams(queryString);
        for (const [key, val] of searchParams.entries()) {
          paramsList.push({ key, val });
        }
      } catch (err) {
        paramsList = queryString.split('&').filter(Boolean).map(pair => {
          const [k, ...v] = pair.split('=');
          return { key: k, val: decodeURIComponent(v.join('=')) };
        });
      }
    }

    const rowId = 'req-log-' + (idx !== undefined ? idx : Math.random().toString(36).substring(2, 8));
    const hasParams = paramsList.length > 0;

    return `
      <tr style="border-bottom: 1px solid rgba(255,255,255,0.05); transition: background 0.15s ease;">
          <td style="padding: 10px; font-family: monospace; color: var(--text-muted); white-space: nowrap;">${dateStr}</td>
          <td style="padding: 10px;"><span class="tag-pill" style="background: rgba(255,255,255,0.05); color: ${methodColor}; border: 1px solid ${methodColor}; font-weight: 700; width: 60px; text-align: center; display: inline-block;">${log.method}</span></td>
          <td style="padding: 10px; font-family: monospace; color: white;">
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                  <span style="font-weight: 600; color: #fff; word-break: break-all;" title="${Components.escapeHtml(pathname)}">${Components.escapeHtml(pathname)}</span>
                  ${hasParams ? `
                      <button type="button" 
                          onclick="event.stopPropagation(); Components.toggleLogParams('${rowId}')" 
                          style="background: rgba(16, 185, 129, 0.12); color: var(--primary); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 999px; padding: 2px 8px; font-size: 0.72rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; transition: all 0.2s ease;"
                          title="Clique para inspecionar os parâmetros desta requisição">
                          <span>?params (${paramsList.length})</span>
                          <i class='bx bx-chevron-down' id="icon-chevron-${rowId}" style="transition: transform 0.2s ease;"></i>
                      </button>
                  ` : ''}
              </div>
          </td>
          <td style="padding: 10px;"><span style="color: ${statusColor}; font-weight: 700;">${log.status}</span></td>
          <td style="padding: 10px; font-family: monospace; color: white; white-space: nowrap;">${log.durationMs ? log.durationMs.toFixed(2) + ' ms' : '-'}</td>
          <td style="padding: 10px; color: white; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${Components.escapeHtml(log.username)} (${Components.escapeHtml(log.email)})">
              <strong>${Components.escapeHtml(log.username)}</strong> <span style="color: var(--text-muted); font-size: 0.8rem;">(${Components.escapeHtml(log.email)})</span>
          </td>
      </tr>
      ${hasParams ? `
      <tr id="details-${rowId}" style="display: none; background: rgba(0, 0, 0, 0.25); border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td colspan="6" style="padding: 12px 16px;">
              <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 12px; display: flex; flex-direction: column; gap: 10px;">
                  <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
                      <div style="display: flex; align-items: center; gap: 8px;">
                          <i class='bx bx-code-curly' style="color: var(--primary); font-size: 1.1rem;"></i>
                          <span style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted);">
                              Parâmetros da Consulta (Query String)
                          </span>
                          <span style="font-size: 0.72rem; color: var(--primary); background: rgba(16, 185, 129, 0.1); padding: 1px 6px; border-radius: 4px; font-weight: 600;">
                              ${paramsList.length} ${paramsList.length === 1 ? 'parâmetro' : 'parâmetros'}
                          </span>
                      </div>
                      <button type="button" 
                          data-url="${Components.escapeHtml(fullPath)}"
                          onclick="Components.copyToClipboard(this.getAttribute('data-url'), this)" 
                          style="background: rgba(255,255,255,0.05); color: var(--text-muted); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; padding: 4px 10px; font-size: 0.75rem; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; transition: all 0.2s ease;">
                          <i class='bx bx-copy'></i>
                          <span>Copiar URL Completa</span>
                      </button>
                  </div>
                  <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                      ${paramsList.map(p => `
                          <div style="display: inline-flex; align-items: center; background: rgba(12, 31, 24, 0.9); border: 1px solid rgba(16, 185, 129, 0.2); border-radius: 6px; padding: 4px 10px; font-size: 0.78rem; font-family: monospace;">
                              <span style="color: var(--primary); font-weight: 600; margin-right: 6px;">${Components.escapeHtml(p.key)}:</span>
                              <span style="color: #f1f5f9; word-break: break-all;">${Components.escapeHtml(p.val)}</span>
                          </div>
                      `).join('')}
                  </div>
                  <div style="font-family: monospace; font-size: 0.72rem; color: var(--text-muted); background: rgba(0,0,0,0.35); padding: 6px 10px; border-radius: 4px; word-break: break-all; border: 1px solid rgba(255,255,255,0.02);">
                      <span style="color: #64748b;">Raw:</span> <span style="color: #cbd5e1;">${Components.escapeHtml(fullPath)}</span>
                  </div>
              </div>
          </td>
      </tr>
      ` : ''}
    `;
  },

  DashboardContent: (summary, topUsers, topEndpoints, proactiveAlerts, databaseLoad, planDist, heartbeat, requestLogs, webhookMetrics) => {
    const activeRefresh = localStorage.getItem('dashboard-auto-refresh') === 'true' ? 'checked' : '';

    const proactiveRows = proactiveAlerts.map(a => `
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
              <td style="padding: 10px 8px 10px 0;"><strong style="color: white;">${a.username}</strong><br><small style="color: var(--text-muted);">${a.email || ''}</small></td>
              <td style="padding: 10px 8px;"><span class="tag-pill">${a.planName}</span></td>
              <td style="color: var(--danger); font-weight: 700; text-align: right; padding: 10px 12px;">${a.usagePercentage}%</td>
              <td style="text-align: center; padding: 10px 8px;">
                  ${a.notified ? 
                      `<i class='bx bx-mail-send' style='color: var(--success); font-size: 1.25rem;' title='Notificação enviada'></i>` : 
                      `<i class='bx bx-envelope' style='color: var(--text-muted); opacity: 0.8; font-size: 1.25rem; cursor: pointer;' title='Clique para enviar notificação de alerta' onclick="Data.resendAlert('${a.userId}', this)"></i>`
                  }
              </td>
          </tr>
      `).join('') || `<tr><td colspan="4" style="text-align: center; color: var(--text-muted); padding: 20px;">Nenhum usuário crítico no momento (>80%)</td></tr>`;

    const dbRows = databaseLoad.map(d => `
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
              <td style="padding: 10px 8px 10px 0; font-family: monospace; color: white;">${d.host}</td>
              <td style="color: var(--text-muted); font-size: 0.85rem; padding: 10px 8px;">${d.database}</td>
              <td style="font-weight: 600; text-align: right; color: white; padding: 10px 12px;">${d.totalRequests.toLocaleString()}</td>
          </tr>
      `).join('') || `<tr><td colspan="3" style="text-align: center; color: var(--text-muted); padding: 20px;">Sem dados</td></tr>`;

    return `
      <style>
      @keyframes pulse-dot-anim {
          0% {
              transform: scale(0.9);
              box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
          }
          70% {
              transform: scale(1.1);
              box-shadow: 0 0 0 5px rgba(16, 185, 129, 0);
          }
          100% {
              transform: scale(0.9);
              box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
          }
      }
      .pulse-dot {
          display: inline-block;
          width: 8px;
          height: 8px;
          background-color: #10b981;
          border-radius: 50%;
          animation: pulse-dot-anim 2s infinite;
      }
      .summary-grid {
          display: flex;
          gap: 1rem;
          overflow-x: auto;
          padding: 8px 0;
          scroll-behavior: smooth;
          -webkit-overflow-scrolling: touch;
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
      }
      .summary-grid::-webkit-scrollbar {
          display: none; /* Hide scrollbar for Chrome, Safari and Opera */
      }
      .summary-grid .card {
          flex: 0 0 230px;
          padding: 1.2rem !important;
          gap: 1.2rem !important;
          margin-bottom: 0 !important;
      }
      .summary-grid .card > div:first-child {
          width: 52px !important;
          height: 52px !important;
          font-size: 2rem !important;
          border-radius: 12px !important;
          flex-shrink: 0;
      }
      .summary-grid .card h2 {
          font-size: 1.45rem !important;
      }
      .slider-arrow:hover {
          background: var(--primary) !important;
          border-color: var(--primary) !important;
      }
      .slider-arrow:hover i {
          color: white !important;
      }
      </style>
      <!-- Toolbar de Controles -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 15px;">
          <div>
              <div style="display: flex; align-items: center; gap: 10px;">
                  <h1 style="margin: 0; color: white;">Dashboard de Uso da API</h1>
                  ${heartbeat ? `
                  <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 20px; background: rgba(255, 255, 255, 0.05); border: 1px solid var(--border); font-size: 0.75rem; font-weight: 600;">
                      <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: ${heartbeat.status === 'ACTIVE' ? '#10b981' : '#ef4444'}; box-shadow: 0 0 8px ${heartbeat.status === 'ACTIVE' ? '#10b981' : '#ef4444'};"></span>
                      <span style="color: ${heartbeat.status === 'ACTIVE' ? '#10b981' : '#ef4444'};">${heartbeat.status === 'ACTIVE' ? 'Consumer Ativo' : 'Consumer Inativo'}</span>
                  </div>
                  ` : ''}
              </div>
              <p style="color: var(--text-muted); margin: 5px 0 0 0; font-size: 0.9rem;">Métricas de consumo, tráfego e usuários em tempo real.</p>
          </div>
          <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
              <!-- Auto Refresh Control -->
              <div style="display: flex; align-items: center; gap: 8px; background: var(--card-bg); border: 1px solid var(--border); padding: 8px 16px; border-radius: 10px;">
                  <label class="switch" style="position: relative; display: inline-block; width: 36px; height: 18px; margin: 0;">
                      <input type="checkbox" id="dashboard-refresh-toggle" onchange="Data.toggleDashboardRefresh(this)" ${activeRefresh} style="width: 100%; height: 100%; cursor: pointer; accent-color: var(--primary);">
                  </label>
                  <span style="font-size: 0.85rem; font-weight: 500; color: var(--text-muted);">
                      Auto-refresh (30m)
                  </span>
                  <span id="dashboard-refresh-countdown" style="font-size: 0.85rem; font-weight: 600; color: var(--primary); margin-left: 5px; display: none;"></span>
              </div>

              <!-- Filtro de Período -->
              <select id="dashboard-date-filter" onchange="Data.fetchDashboard()" 
                  style="
                      padding: 10px 16px; 
                      border-radius: 10px; 
                      border: 1px solid var(--border); 
                      background: var(--card-bg); 
                      color: white; 
                      cursor: pointer;
                      font-weight: 500;
                      outline: none;
                  ">
                  <option value="1h">Última 1 hora</option>
                  <option value="6h">Últimas 6 horas</option>
                  <option value="24h">Últimas 24 horas</option>
                  <option value="7days">Últimos 7 dias</option>
                  <option value="30days" selected>Últimos 30 dias</option>
              </select>
              <button id="btn-export-dossier" class="btn" onclick="Data.downloadInternalDossier()" title="Exportar Dossiê Geral (PDF)" style="background: #f59e0b; color: white; padding: 10px 16px; border-radius: 10px; display: flex; align-items: center; gap: 8px; font-weight: 600; width: auto;">
                  <i class='bx bxs-file-pdf' style="font-size: 1.2rem;"></i> Exportar Dossiê
              </button>
              <button class="btn btn-outline" onclick="Data.fetchDashboard()" title="Atualizar dados" style="padding: 10px; border-radius: 10px;">
                  <i class='bx bx-refresh' style="font-size: 1.2rem;"></i>
              </button>
          </div>
      </div>

      <!-- Cards de Visão Executiva -->
      <div class="summary-grid-wrapper" style="position: relative; margin-bottom: 2rem;">
          <!-- Botão Seta Esquerda -->
          <button onclick="document.getElementById('summary-grid-id').scrollBy({ left: -240, behavior: 'smooth' })" 
                  class="slider-arrow arrow-left" 
                  title="Anterior"
                  style="
                      position: absolute; 
                      left: -18px; 
                      top: 50%; 
                      transform: translateY(-50%); 
                      width: 36px; 
                      height: 36px; 
                      border-radius: 50%; 
                      background: var(--card-bg); 
                      border: 1px solid var(--border); 
                      color: white; 
                      display: flex; 
                      align-items: center; 
                      justify-content: center; 
                      cursor: pointer; 
                      z-index: 10; 
                      box-shadow: 0 4px 12px rgba(0,0,0,0.5); 
                      transition: all 0.2s ease;
                      outline: none;
                  ">
              <i class='bx bx-chevron-left' style="font-size: 1.6rem; color: var(--text-muted); transition: color 0.2s;"></i>
          </button>

          <div id="summary-grid-id" class="summary-grid" style="margin-bottom: 0;">
              <div class="card" style="padding: 1.5rem; display: flex; align-items: center; gap: 1.5rem;">
                  <div style="font-size: 2.2rem; color: var(--primary); background: rgba(16, 185, 129, 0.1); width: 60px; height: 60px; flex-shrink: 0; border-radius: 14px; display: flex; align-items: center; justify-content: center;">
                      <i class='bx bx-data'></i>
                  </div>
                  <div>
                      <small style="color: var(--text-muted); font-weight: 600; display: block; margin-bottom: 4px;">TOTAL DE REQUISIÇÕES</small>
                      <h2 style="margin: 0; font-size: 1.6rem; color: white;">${summary.totalRequests.toLocaleString()}</h2>
                  </div>
              </div>
              <div class="card" style="padding: 1.5rem; display: flex; align-items: center; gap: 1.5rem;">
                  <div style="font-size: 2.2rem; color: var(--primary); background: rgba(16, 185, 129, 0.1); width: 60px; height: 60px; flex-shrink: 0; border-radius: 14px; display: flex; align-items: center; justify-content: center;">
                      <i class='bx bx-group'></i>
                  </div>
                  <div>
                      <small style="color: var(--text-muted); font-weight: 600; display: block; margin-bottom: 4px;">USUÁRIOS ATIVOS</small>
                      <h2 style="margin: 0; font-size: 1.6rem; color: white;">${summary.activeUsers.toLocaleString()}</h2>
                  </div>
              </div>
              <div class="card" style="padding: 1.5rem; display: flex; align-items: center; gap: 1.5rem;">
                  <div style="font-size: 2.2rem; color: var(--success); background: rgba(16, 185, 129, 0.1); width: 60px; height: 60px; flex-shrink: 0; border-radius: 14px; display: flex; align-items: center; justify-content: center;">
                      <i class='bx bx-check-double'></i>
                  </div>
                  <div>
                      <small style="color: var(--text-muted); font-weight: 600; display: block; margin-bottom: 4px;">TAXA DE SUCESSO</small>
                      <h2 style="margin: 0; font-size: 1.6rem; color: white;">${summary.successRate.toFixed(2)}%</h2>
                  </div>
              </div>
              <div class="card" style="padding: 1.5rem; display: flex; align-items: center; gap: 1.5rem;">
                  <div style="font-size: 2.2rem; color: var(--danger); background: rgba(239, 68, 68, 0.1); width: 60px; height: 60px; flex-shrink: 0; border-radius: 14px; display: flex; align-items: center; justify-content: center;">
                      <i class='bx bx-shield-quarter'></i>
                  </div>
                  <div>
                      <small style="color: var(--text-muted); font-weight: 600; display: block; margin-bottom: 4px;">LIMITES EXCEDIDOS (429)</small>
                      <h2 style="margin: 0; font-size: 1.6rem; color: white;">${summary.rateLimitHits.toLocaleString()}</h2>
                  </div>
              </div>
              <div class="card" style="padding: 1.5rem; display: flex; align-items: center; gap: 1.5rem;">
                  <div style="font-size: 2.2rem; color: #f59e0b; background: rgba(245, 158, 11, 0.1); width: 60px; height: 60px; flex-shrink: 0; border-radius: 14px; display: flex; align-items: center; justify-content: center;">
                      <i class='bx bx-time-five'></i>
                  </div>
                  <div>
                      <small style="color: var(--text-muted); font-weight: 600; display: block; margin-bottom: 4px;">LATÊNCIA P95</small>
                      <h2 style="margin: 0; font-size: 1.6rem; color: white;">${summary.p95Latency ? summary.p95Latency + ' ms' : '0 ms'}</h2>
                  </div>
              </div>
              <div class="card" style="padding: 1.5rem; display: flex; align-items: center; gap: 1.5rem;">
                  <div style="font-size: 2.2rem; color: #6366f1; background: rgba(99, 102, 241, 0.1); width: 60px; height: 60px; flex-shrink: 0; border-radius: 14px; display: flex; align-items: center; justify-content: center; position: relative;">
                      <i class='bx bx-pulse'></i>
                      <span class="pulse-dot" style="position: absolute; top: 12px; right: 12px;"></span>
                  </div>
                  <div>
                      <small style="color: var(--text-muted); font-weight: 600; display: block; margin-bottom: 4px;">REQUISIÇÕES / MINUTO (RPM)</small>
                      <h2 style="margin: 0; font-size: 1.6rem; color: white;">${(summary.currentRpm ?? 0).toLocaleString()} RPM</h2>
                      <span style="font-size: 0.75rem; color: var(--text-muted); display: block; margin-top: 4px;">
                          Média no período: ${(summary.averageRpm ?? 0).toLocaleString()}
                      </span>
                  </div>
              </div>
              <div class="card" style="padding: 1.5rem; display: flex; align-items: center; gap: 1.5rem;">
                  <div style="font-size: 2.2rem; color: #3b82f6; background: rgba(59, 130, 246, 0.1); width: 60px; height: 60px; flex-shrink: 0; border-radius: 14px; display: flex; align-items: center; justify-content: center;">
                      <i class='bx bx-broadcast'></i>
                  </div>
                  <div>
                      <small style="color: var(--text-muted); font-weight: 600; display: block; margin-bottom: 4px;">WEBHOOKS ATIVOS</small>
                      <h2 style="margin: 0; font-size: 1.6rem; color: white;">
                          ${webhookMetrics ? webhookMetrics.activeSubscriptions : 0} <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: 400;">/ ${webhookMetrics ? webhookMetrics.totalSubscriptions : 0}</span>
                      </h2>
                      <span style="font-size: 0.75rem; color: ${(webhookMetrics && (webhookMetrics.totalDeliveries24h > 0 ? (webhookMetrics.successRatePercent ?? webhookMetrics.successRate24h ?? 100) >= 95 : true)) ? '#10b981' : '#f59e0b'}; display: block; margin-top: 4px;">
                          ${webhookMetrics && webhookMetrics.totalDeliveries24h > 0 ? `${webhookMetrics.successRatePercent ?? webhookMetrics.successRate24h ?? 100}% sucesso (24h)` : '100% operacional'} · ${webhookMetrics ? webhookMetrics.totalDeliveries24h : 0} envios
                      </span>
                  </div>
              </div>
          </div>

          <!-- Botão Seta Direita -->
          <button onclick="document.getElementById('summary-grid-id').scrollBy({ left: 240, behavior: 'smooth' })" 
                  class="slider-arrow arrow-right" 
                  title="Próximo"
                  style="
                      position: absolute; 
                      right: -18px; 
                      top: 50%; 
                      transform: translateY(-50%); 
                      width: 36px; 
                      height: 36px; 
                      border-radius: 50%; 
                      background: var(--card-bg); 
                      border: 1px solid var(--border); 
                      color: white; 
                      display: flex; 
                      align-items: center; 
                      justify-content: center; 
                      cursor: pointer; 
                      z-index: 10; 
                      box-shadow: 0 4px 12px rgba(0,0,0,0.5); 
                      transition: all 0.2s ease;
                      outline: none;
                  ">
              <i class='bx bx-chevron-right' style="font-size: 1.6rem; color: var(--text-muted); transition: color 0.2s;"></i>
          </button>
      </div>

      <!-- Linha 1: Evolução Temporal & Status Codes -->
      <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; margin-bottom: 2rem; min-height: 350px; flex-wrap: wrap;">
          <!-- Gráfico de Linha de requisições -->
          <div class="card" style="padding: 1.5rem; display: flex; flex-direction: column;">
              <h3 style="margin-top: 0; margin-bottom: 1rem; color: white;">Evolução Temporal das Requisições</h3>
              <div id="chart-time-series" style="flex-grow: 1; width: 100%; min-height: 300px;"></div>
          </div>
          <!-- Gráfico Donut de Status Codes -->
          <div class="card" style="padding: 1.5rem; display: flex; flex-direction: column;">
              <h3 style="margin-top: 0; margin-bottom: 1rem; color: white;">Distribuição de Status HTTP</h3>
              <div id="chart-status-dist" style="flex-grow: 1; width: 100%; min-height: 300px; display: flex; align-items: center; justify-content: center;"></div>
          </div>
      </div>

      <!-- Linha 2: Top Usuários -->
      <div class="card" style="margin-bottom: 2rem; padding: 1.5rem;">
          <h3 style="margin-top: 0; margin-bottom: 1rem; color: white;">Top Usuários (Maior Consumo)</h3>
          <div class="table-container" style="max-height: 400px; overflow-y: auto;">
              <table style="width: 100%; border-collapse: collapse;">
                  <thead>
                      <tr style="border-bottom: 1px solid var(--border);">
                          <th style="text-align: left; padding: 10px; color: var(--text-muted);">Usuário / Cliente</th>
                          <th style="text-align: left; padding: 10px; color: var(--text-muted);">Plano</th>
                          <th style="text-align: center; padding: 10px; width: 140px; color: var(--text-muted);">Total Requisições</th>
                          <th style="text-align: left; padding: 10px; width: 200px; color: var(--text-muted);">Progresso Limite Mensal</th>
                          <th style="text-align: left; padding: 10px; width: 130px; color: var(--text-muted);">Cota/Minuto</th>
                          <th style="text-align: center; padding: 10px; width: 100px; color: var(--text-muted);">Taxa Erro</th>
                          <th style="text-align: left; padding: 10px; width: 100px; color: var(--text-muted);">Status</th>
                          <th style="text-align: center; padding: 10px; width: 100px; color: var(--text-muted);">Dossiê</th>
                      </tr>
                  </thead>
                  <tbody>
                      ${topUsers.map(Components.DashboardTopUserRow).join('') || '<tr><td colspan="8" style="text-align: center; color: var(--text-muted); padding: 20px;">Nenhum log de requisição encontrado.</td></tr>'}
                  </tbody>
              </table>
          </div>
      </div>

      <!-- Linha 3: Log de Requisições HTTP (Real-Time) com Paginação -->
      <div class="card" style="margin-bottom: 2rem; padding: 1.5rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 10px;">
              <div>
                  <h3 style="margin: 0; color: white; display: flex; align-items: center; gap: 8px;">
                      <i class='bx bx-list-ul' style="color: var(--primary);"></i> Log de Requisições HTTP (Real-Time)
                  </h3>
                  <p style="color: var(--text-muted); font-size: 0.8rem; margin: 4px 0 0 0;">Histórico recente de requisições de clientes do período selecionado.</p>
              </div>
              <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600; background: rgba(255,255,255,0.05); padding: 4px 12px; border-radius: 20px;">Auditoria de Performance</span>
          </div>
          <div class="table-container" style="max-height: 450px; overflow-y: auto; overflow-x: auto;">
              <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem; table-layout: fixed;">
                  <thead>
                      <tr style="border-bottom: 1px solid var(--border); text-align: left; color: var(--text-muted);">
                          <th style="padding: 10px; width: 170px; color: var(--text-muted);">Timestamp</th>
                          <th style="padding: 10px; width: 75px; color: var(--text-muted);">Método</th>
                          <th style="padding: 10px; color: var(--text-muted);">Endpoint</th>
                          <th style="padding: 10px; width: 75px; color: var(--text-muted);">Status</th>
                          <th style="padding: 10px; width: 130px; color: var(--text-muted);">Tempo Resposta</th>
                          <th style="padding: 10px; width: 230px; color: var(--text-muted);">Usuário Chamador</th>
                      </tr>
                  </thead>
                  <tbody>
                      ${requestLogs.data.map(Components.DashboardRequestLogRow).join('') || '<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 20px;">Nenhum log de requisição no período.</td></tr>'}
                  </tbody>
              </table>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border); flex-wrap: wrap; gap: 10px;">
              <span style="color: var(--text-muted); font-size: 0.8rem; font-weight: 500;">
                  Página <strong style="color: white;">${requestLogs.meta.page}</strong> de <strong style="color: white;">${requestLogs.meta.totalPages || 1}</strong> (Total: ${requestLogs.meta.total})
              </span>
              <div style="display: flex; gap: 8px;">
                  <button class="btn btn-outline" onclick="Data.changeLogsPage(${requestLogs.meta.page - 1})" ${requestLogs.meta.page <= 1 ? 'disabled style="opacity: 0.4; cursor: not-allowed;"' : ''} style="padding: 6px 14px; font-size: 0.8rem; font-weight: 600; border-radius: 6px;">
                      Anterior
                  </button>
                  <button class="btn btn-outline" onclick="Data.changeLogsPage(${requestLogs.meta.page + 1})" ${requestLogs.meta.page >= requestLogs.meta.totalPages ? 'disabled style="opacity: 0.4; cursor: not-allowed;"' : ''} style="padding: 6px 14px; font-size: 0.8rem; font-weight: 600; border-radius: 6px;">
                      Próxima
                  </button>
              </div>
          </div>
      </div>

      <!-- Linha 3: Top Endpoints -->
      <div class="card" style="margin-bottom: 2rem; padding: 1.5rem;">
          <h3 style="margin-top: 0; margin-bottom: 1rem; color: white;">Top Endpoints (Mais Requisitados & Latência)</h3>
          <div class="table-container" style="max-height: 400px; overflow-y: auto;">
              <table style="width: 100%; border-collapse: collapse;">
                  <thead>
                      <tr style="border-bottom: 1px solid var(--border);">
                          <th style="text-align: left; padding: 10px; width: 80px; color: var(--text-muted);">Método</th>
                          <th style="text-align: left; padding: 10px; color: var(--text-muted);">Rota / Endpoint Sanitizado</th>
                          <th style="text-align: center; padding: 10px; width: 140px; color: var(--text-muted);">Total Chamadas</th>
                          <th style="text-align: center; padding: 10px; width: 120px; color: var(--text-muted);">Taxa de Sucesso</th>
                          <th style="text-align: center; padding: 10px; width: 120px; color: var(--text-muted);">Média Latência</th>
                          <th style="text-align: center; padding: 10px; width: 120px; color: var(--text-muted);">Latência P95</th>
                      </tr>
                  </thead>
                  <tbody>
                      ${topEndpoints.map(Components.DashboardTopEndpointRow).join('') || '<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 20px;">Nenhum log de requisição encontrado.</td></tr>'}
                  </tbody>
              </table>
          </div>
      </div>

      <!-- Linha 4: Tabelas Menores Auxiliares -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;">
          <!-- Alertas Proativos -->
          <div class="card" style="padding: 1.5rem; display: flex; flex-direction: column;">
              <h3 style="margin-top: 0; margin-bottom: 0.5rem; color: var(--danger); display: flex; align-items: center; gap: 8px;">
                  <i class='bx bx-bell'></i> Alertas Críticos (>80% do Limite)
              </h3>
              <p style="color: var(--text-muted); font-size: 0.8rem; margin: 0 0 1rem 0;">Usuários próximos ao estouro mensal do plano.</p>
              <div style="flex-grow: 1; overflow-y: auto; max-height: 250px;">
                  <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                      <thead>
                          <tr style="border-bottom: 1px solid var(--border); color: var(--text-muted);">
                              <th style="text-align: left; padding: 8px 8px 8px 0; color: var(--text-muted);">Usuário</th>
                              <th style="text-align: left; padding: 8px 8px; color: var(--text-muted); width: 75px;">Plano</th>
                              <th style="text-align: right; padding: 8px 12px; color: var(--text-muted); width: 90px;">Uso %</th>
                              <th style="text-align: center; padding: 8px 8px; color: var(--text-muted); width: 95px;">Notificado</th>
                          </tr>
                      </thead>
                      <tbody>
                          ${proactiveRows}
                      </tbody>
                  </table>
              </div>
          </div>

          <!-- Banco de Dados Load -->
          <div class="card" style="padding: 1.5rem; display: flex; flex-direction: column;">
              <h3 style="margin-top: 0; margin-bottom: 0.5rem; color: white; display: flex; align-items: center; gap: 8px;">
                  <i class='bx bx-server'></i> Carga por Banco de Dados
              </h3>
              <p style="color: var(--text-muted); font-size: 0.8rem; margin: 0 0 1rem 0;">Acessos consolidados por servidor/banco de dados.</p>
              <div style="flex-grow: 1; overflow-y: auto; max-height: 250px;">
                  <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                      <thead>
                          <tr style="border-bottom: 1px solid var(--border); color: var(--text-muted);">
                              <th style="text-align: left; padding: 8px 8px 8px 0; color: var(--text-muted);">Host</th>
                              <th style="text-align: left; padding: 8px 8px; color: var(--text-muted);">Database</th>
                              <th style="text-align: right; padding: 8px 12px; color: var(--text-muted); width: 100px;">Chamadas</th>
                          </tr>
                      </thead>
                      <tbody>
                          ${dbRows}
                      </tbody>
                  </table>
              </div>
          </div>
      </div>

      `;
  },
  GuideRow: (g) => {
    const isAct = g.active !== false;
    const dateFormatted = g.createdAt
      ? new Date(g.createdAt).toLocaleDateString('pt-BR')
      : '-';
    const codeTag = g.code
      ? `<span style="font-family: monospace; font-weight: 700; color: var(--primary); background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.3); padding: 3px 8px; border-radius: 6px; font-size: 0.8rem;">${g.code}</span>`
      : `<span style="color: var(--text-muted); font-size: 0.8rem;">-</span>`;

    const statusBadge = isAct
      ? `<span style="background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.4); padding: 3px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: 700;">Ativo</span>`
      : `<span style="background: rgba(239, 68, 68, 0.2); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.4); padding: 3px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: 700;">Inativo</span>`;

    const desc = g.description && g.description.length > 70
      ? g.description.substring(0, 70) + '...'
      : (g.description || '-');

    return `
      <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <td>${codeTag}</td>
        <td><span style="background: rgba(255, 255, 255, 0.06); color: var(--text-muted); padding: 3px 8px; border-radius: 6px; font-size: 0.75rem; text-transform: uppercase; font-weight: 600;">${g.category || 'Geral'}</span></td>
        <td>
          <div style="font-weight: 600; color: #fff; margin-bottom: 2px;">${g.title}</div>
          <small style="color: var(--text-muted); font-size: 0.8rem;" title="${g.description || ''}">${desc}</small>
        </td>
        <td>
          <a href="${g.publicUrl || '#'}" target="_blank" style="color: var(--primary); text-decoration: none; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 4px; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            <i class='bx bxs-file-pdf'></i> Abrir PDF
          </a>
        </td>
        <td style="font-size: 0.85rem; color: var(--text-muted);">${dateFormatted}</td>
        <td style="text-align: center;">${statusBadge}</td>
        <td>
          <div style="display: flex; gap: 6px; justify-content: flex-end;">
            <button class="btn btn-outline btn-sm" onclick="UI.openGuideModal('${g.id}')" title="Editar Guia">
              <i class='bx bx-edit'></i>
            </button>
            <button class="btn btn-sm ${isAct ? 'btn-outline' : 'btn-primary'}" onclick="Data.toggleGuideActive('${g.id}', ${isAct})" title="${isAct ? 'Desativar Guia' : 'Ativar Guia'}">
              <i class='bx ${isAct ? 'bx-hide' : 'bx-show'}'></i>
            </button>
            <button class="btn btn-danger btn-sm" onclick="Data.deleteGuide('${g.id}')" title="Excluir Guia">
              <i class='bx bx-trash'></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  },

  GuideTable: (guides) => `
    <div class="card">
      <div class="card-header" style="flex-wrap: wrap; gap: 12px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
        <div>
          <h2 style="margin: 0 0 4px 0; font-size: 1.35rem; display: flex; align-items: center; gap: 8px;">
            <i class='bx bxs-file-pdf' style="color: var(--primary);"></i> Gestão de Guias em PDF
          </h2>
          <p style="color: var(--text-muted); font-size: 0.85rem; margin: 0;">Cadastre, edite e controle a visibilidade dos guias técnicos exibidos no portal do cliente.</p>
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <button class="btn btn-outline" onclick="Data.fetchGuides()" title="Atualizar listagem"><i class='bx bx-refresh'></i></button>
          <button class="btn btn-primary" onclick="UI.openGuideModal()">+ Novo Guia</button>
        </div>
      </div>

      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th style="width: 100px;">Código</th>
              <th style="width: 120px;">Categoria</th>
              <th>Título / Descrição</th>
              <th style="width: 140px;">Arquivo / URL</th>
              <th style="width: 100px;">Criado em</th>
              <th style="width: 90px; text-align: center;">Status</th>
              <th style="width: 130px; text-align: right;">Ações</th>
            </tr>
          </thead>
          <tbody>
            ${guides && guides.length > 0
              ? guides.map(Components.GuideRow).join('')
              : '<tr><td colspan="7" style="text-align: center; padding: 3rem; color: var(--text-muted);"><i class="bx bx-file" style="font-size: 2.5rem; opacity: 0.3; display: block; margin-bottom: 8px;"></i>Nenhum guia cadastrado até o momento.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  `,

  GuideModal: (guide) => {
    const isEdit = !!guide;
    const title = isEdit ? 'Editar Guia em PDF' : 'Novo Guia em PDF';
    const g = guide || {};

    return `
      <div class="modal-header">
        <h3><i class='bx bxs-file-pdf' style="color: var(--primary);"></i> ${title}</h3>
        <button class="btn-close" onclick="UI.closeGuideModal()">&times;</button>
      </div>
      <form id="guide-form" onsubmit="Data.saveGuide(event, '${g.id || ''}')" style="display: flex; flex-direction: column; gap: 16px;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
          <div class="form-group" style="margin: 0;">
            <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Código (ex: L2.11.1)</label>
            <input type="text" id="guide-code" class="input" placeholder="L2.11.1" value="${g.code || ''}">
          </div>
          <div class="form-group" style="margin: 0;">
            <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Categoria *</label>
            <input type="text" id="guide-category" class="input" required placeholder="Listagens, Cadastros, Financeiro..." value="${g.category || 'Listagens'}">
          </div>
        </div>

        <div class="form-group" style="margin: 0;">
          <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Título do Guia *</label>
          <input type="text" id="guide-title" class="input" required placeholder="Ex: Listagem de Giro de Estoque Físico" value="${g.title || ''}">
        </div>

        <div class="form-group" style="margin: 0;">
          <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Descrição Detalhada *</label>
          <textarea id="guide-description" class="input" required rows="3" placeholder="Explique resumidamente as regras de negócio e objetivos do guia...">${g.description || ''}</textarea>
        </div>

        <div class="form-group" style="margin: 0; background: rgba(0,0,0,0.25); border: 1px dashed var(--border); padding: 14px; border-radius: 10px;">
          <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">
            <i class='bx bx-upload'></i> Enviar Arquivo PDF
          </label>
          <input type="file" id="guide-file" accept=".pdf" style="font-size: 0.85rem; color: var(--text-muted); width: 100%;">
          <small style="display: block; color: var(--text-muted); font-size: 0.78rem; margin-top: 6px;">Ao anexar um arquivo, o upload salvará o PDF diretamente no servidor e gerará o link automaticamente.</small>
        </div>

        <div class="form-group" style="margin: 0;">
          <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">URL Pública do Arquivo</label>
          <input type="text" id="guide-public-url" class="input" placeholder="https://info-api.infobrasilsistemas.com.br/integration/guides/..." value="${g.publicUrl || ''}">
          <small style="display: block; color: var(--text-muted); font-size: 0.78rem; margin-top: 4px;">Pode ser preenchido manualmente ou gerado via upload do arquivo acima.</small>
        </div>

        <div style="display: flex; align-items: center; gap: 8px; margin-top: 4px;">
          <input type="checkbox" id="guide-active" style="width: 18px; height: 18px; cursor: pointer; accent-color: var(--primary);" ${g.active !== false ? 'checked' : ''}>
          <label for="guide-active" style="margin: 0; cursor: pointer; user-select: none; font-size: 0.9rem;">Guia ativo e visível no portal do cliente</label>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 10px; border-top: 1px solid var(--border); padding-top: 16px;">
          <button type="button" class="btn btn-outline" onclick="UI.closeGuideModal()">Cancelar</button>
          <button type="submit" id="btn-save-guide" class="btn btn-primary">Salvar Guia</button>
        </div>
      </form>
    `;
  },
};
