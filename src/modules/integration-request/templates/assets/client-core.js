// Interceptor global de requisições para silent token refresh
const originalFetch = window.fetch;
window.fetch = async function (url, options = {}) {
    let res = await originalFetch(url, options);

    const isApiRequest = typeof url === 'string' && (url.includes('/api/v1') || url.includes('/integration/scope-expansion'));
    const isAuthRequest = typeof url === 'string' && (url.includes('/auth/login') || url.includes('/auth/refresh'));

    if (res.status === 401 && isApiRequest && !isAuthRequest) {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
            try {
                const refreshRes = await originalFetch('/api/v1/auth/refresh', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ refresh_token: refreshToken })
                });

                if (refreshRes.ok) {
                    const data = await refreshRes.json();
                    localStorage.setItem('token', data.access_token);

                    // Atualiza o header Authorization nas opções
                    const newOptions = { ...options };
                    if (!newOptions.headers) {
                        newOptions.headers = {};
                    }

                    if (newOptions.headers instanceof Headers) {
                        newOptions.headers.set('Authorization', 'Bearer ' + data.access_token);
                    } else if (Array.isArray(newOptions.headers)) {
                        newOptions.headers = newOptions.headers.map(h =>
                            h[0].toLowerCase() === 'authorization' ? [h[0], 'Bearer ' + data.access_token] : h
                        );
                    } else {
                        newOptions.headers = { ...newOptions.headers };
                        newOptions.headers['Authorization'] = 'Bearer ' + data.access_token;
                    }

                    // Refaz a requisição original com o novo token
                    res = await originalFetch(url, newOptions);
                }
            } catch (err) {
                console.error('Erro silencioso na tentativa de refresh:', err);
            }
        }
    }
    return res;
};

const API_URL = '/api/v1';

const Translations = {
    modules: {
        'user': 'Usuários',
        'role': 'Cargos (Roles)',
        'permission': 'Permissões',
        'products': 'Produtos',
        'stores': 'Lojas',
        'brands': 'Marcas',
        'groups': 'Grupos',
        'orders': 'Pedidos',
        'integration-request': 'Solicitações de Integração',
        'db-credentials': 'Credenciais de Banco',
        'payment-methods': 'Formas de Pagamento',
        'payment-plans': 'Planos de Pagamento',
        'account-receivable': 'Contas a Receber',
        'account-payable': 'Contas a Pagar',
        'clients': 'Clientes',
        'employees': 'Funcionários',
        'suppliers': 'Fornecedores',
        'service-providers': 'Prestadores',
        'deliveries': 'Entregas',
        'call-centers': 'Call Center',
        'purchases': 'Compras / Entradas',
        'purchase': 'Compras / Entradas',
        'compras': 'Compras / Entradas',
        'fiscal-entries': 'Entradas Fiscais',
        'fiscal-entry': 'Entradas Fiscais',
        'entradas-fiscais': 'Entradas Fiscais',
        'entradas_apoio': 'Entradas Fiscais',
        'entradas-apoio': 'Entradas Fiscais',
        'adjustments': 'Acertos de Estoque',
        'adjustment': 'Acertos de Estoque',
        'acertos': 'Acertos de Estoque',
        'production-orders': 'Ordens de Produção',
        'proposals': 'Propostas',
        'proposal': 'Propostas',
        'propostas': 'Propostas',
        'announcement': 'Avisos do Sistema',
        'cities': 'Cidades',
        'dashboard': 'Dashboard de Uso',
        'tax-classifications': 'Classificação Tributária IBS/CBS',
        'cost-centers': 'Centros de Custo',
    },
    actions: {
        'view': 'Visualizar',
        'create': 'Criar',
        'update': 'Editar',
        'delete': 'Excluir',
        'manage': 'Gerenciar',
        'setup': 'Configurar',
        'approve': 'Aprovar',
        'reject': 'Recusar'
    },
    translate(perm) {
        let clean = perm.replace(/^(core|tenant)\./, '');
        const parts = clean.split('.');
        if (parts.length >= 2) {
            const mod = this.modules[parts[0]] || parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
            const act = this.actions[parts[1]] || parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
            return `${mod}: ${act}`;
        }
        return clean.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    },
    translateAction(perm) {
        let clean = perm.replace(/^(core|tenant)\./, '');
        const parts = clean.split('.');
        if (parts.length >= 2) {
            return this.actions[parts[1]] || parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
        }
        return this.translate(perm);
    }
};

const Auth = {
    getToken: () => localStorage.getItem('token'),
    setToken: (t) => localStorage.setItem('token', t),
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('refresh_token');
        location.reload();
    },
    async check() {
        const token = this.getToken();
        if (!token) {
            UI.showLogin();
            return;
        }

        try {
            const res = await fetch(`${API_URL}/auth/me`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const user = await res.json();
                UI.initApp(user);
            } else {
                this.logout();
            }
        } catch (e) {
            this.logout();
        }
    }
};

const UI = {
    showLogin() {
        document.getElementById('login-container').classList.remove('hidden');
        document.getElementById('app-container').classList.add('hidden');
    },
    async initApp(user) {
        document.getElementById('login-container').classList.add('hidden');
        document.getElementById('app-container').classList.remove('hidden');

        document.getElementById('user-display-name').textContent = user.username || 'Usuário';
        document.getElementById('user-avatar').textContent = (user.username || 'U').charAt(0).toUpperCase();
        document.getElementById('user-role-name').textContent = user.roles && user.roles.length > 0 ? user.roles[0].name : 'Sem Cargo';

        // Agrupamento de Permissões
        const grouped = {};
        user.permissions.forEach(p => {
            const clean = p.replace(/^(core|tenant)\./, '');
            const resource = clean.split('.')[0];
            if (!grouped[resource]) grouped[resource] = [];
            grouped[resource].push(p);
        });

        const list = document.getElementById('permissions-list');
        list.innerHTML = Object.entries(grouped).map(([resource, perms]) => {
            const title = Translations.modules[resource] || resource.charAt(0).toUpperCase() + resource.slice(1);
            return `
                <div class="perm-group">
                    <h4>${title}</h4>
                    <div class="perm-items">
                        ${perms.map(p => `<span class="perm-tag">${Translations.translateAction(p)}</span>`).join('')}
                    </div>
                </div>
            `;
        }).join('');

        await this.loadStats();
        this.loadPlans();
        this.loadAnnouncements();
        this.loadUptimeStatus();
        ScopeExpansion.init(user);

        // Inicializa aba pela URL ou padrão 'guide'
        const hash = window.location.hash.replace('#', '');
        this.switchTab(hash || 'guide', false);
    },

    announcements: [],
    unreadAnnouncements: [],
    readAnnouncements: [],
    activeDrawerTab: 'unread',
    currentAnnIndex: 0,

    async loadAnnouncements() {
        try {
            const token = Auth.getToken();
            const [resUnread, resRead] = await Promise.all([
                fetch(`${API_URL}/announcements`, { headers: { 'Authorization': `Bearer ${token}` } }),
                fetch(`${API_URL}/announcements/read`, { headers: { 'Authorization': `Bearer ${token}` } })
            ]);

            if (resUnread.ok) {
                this.unreadAnnouncements = await resUnread.json();
                this.announcements = this.unreadAnnouncements;
                this.renderAnnouncements();
                this.updateNotificationsBadge();
            }

            if (resRead.ok) {
                this.readAnnouncements = await resRead.json();
            }

            this.renderNotificationsDrawer();
        } catch (e) {
            console.error('Erro ao carregar avisos', e);
        }
    },

    updateNotificationsBadge() {
        const badge = document.getElementById('notifications-badge');
        const count = this.unreadAnnouncements.length;
        if (badge) {
            if (count > 0) {
                badge.textContent = count;
                badge.classList.remove('hidden');
            } else {
                badge.classList.add('hidden');
            }
        }
    },

    toggleNotificationsMenu(open) {
        const drawer = document.getElementById('notifications-drawer');
        const overlay = document.getElementById('drawer-overlay');
        if (open) {
            drawer.classList.add('open');
            overlay.classList.add('open');
            this.loadAnnouncements();
        } else {
            drawer.classList.remove('open');
            overlay.classList.remove('open');
        }
    },

    switchDrawerTab(tabId) {
        this.activeDrawerTab = tabId;
        const tabUnread = document.getElementById('drawer-tab-unread');
        const tabRead = document.getElementById('drawer-tab-read');

        if (tabId === 'unread') {
            tabUnread.classList.add('active');
            tabRead.classList.remove('active');
        } else {
            tabRead.classList.add('active');
            tabUnread.classList.remove('active');
        }

        this.renderNotificationsDrawer();
    },

    renderNotificationsDrawer() {
        const listEl = document.getElementById('notifications-list');
        if (!listEl) return;

        const list = this.activeDrawerTab === 'unread' ? this.unreadAnnouncements : this.readAnnouncements;

        if (!list || list.length === 0) {
            listEl.innerHTML = `
                <div class="empty-notifications">
                    <i class='bx bx-bell-off'></i>
                    <p>Nenhum aviso por aqui.</p>
                </div>
            `;
            return;
        }

        listEl.innerHTML = list.map(ann => {
            const iconMap = {
                'DOC': 'bx-book-open',
                'INFO': 'bx-info-circle',
                'WARNING': 'bx-error-alt',
                'ALERT': 'bx-alarm-exclamation'
            };
            const icon = iconMap[ann.type] || 'bx-bell';

            const date = new Date(ann.createdAt);
            const dateStr = date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });

            const isUnread = this.activeDrawerTab === 'unread';

            return `
                <div class="notification-item ${ann.type.toLowerCase()} ${isUnread ? 'unread' : ''}">
                    <div class="notification-icon">
                        <i class='bx ${icon}'></i>
                    </div>
                    <div class="notification-body">
                        <div class="notification-text">${ann.text}</div>
                        ${ann.ctaText ? `<a href="${ann.ctaLink || '#'}" target="_blank" class="notification-link">${ann.ctaText}</a>` : ''}
                        <div class="notification-time">${dateStr}</div>
                    </div>
                    ${isUnread ? `
                        <div class="notification-actions">
                            <button class="btn-mark-read" onclick="UI.dismissAnnouncementById('${ann.id}')" title="Marcar como lida">
                                <i class='bx bx-check'></i>
                            </button>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');
    },

    async dismissAnnouncementById(id) {
        try {
            // Chamada otimista
            const indexUnread = this.unreadAnnouncements.findIndex(ann => ann.id === id);
            if (indexUnread !== -1) {
                const [ann] = this.unreadAnnouncements.splice(indexUnread, 1);
                this.readAnnouncements.unshift(ann);
                this.announcements = this.unreadAnnouncements;

                this.renderAnnouncements();
                this.updateNotificationsBadge();
                this.renderNotificationsDrawer();
            }

            await fetch(`${API_URL}/announcements/${id}/view`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${Auth.getToken()}` }
            });
        } catch (e) {
            console.error('Erro ao dispensar aviso no drawer', e);
            this.loadAnnouncements();
        }
    },

    renderAnnouncements() {
        const bar = document.getElementById('announcement-bar');
        const slider = document.getElementById('announcement-slider');

        if (!this.announcements || this.announcements.length === 0) {
            bar.classList.add('hidden');
            return;
        }

        bar.classList.remove('hidden');

        slider.innerHTML = this.announcements.map(ann => {
            const iconMap = {
                'DOC': 'bx-book-open',
                'INFO': 'bx-info-circle',
                'WARNING': 'bx-error-alt',
                'ALERT': 'bx-alarm-exclamation'
            };
            const labelMap = {
                'DOC': 'Documentação & Guia',
                'INFO': 'Informativo',
                'WARNING': 'Atenção Operacional',
                'ALERT': 'Urgente / Alerta'
            };
            const icon = iconMap[ann.type] || 'bx-bell';
            const label = labelMap[ann.type] || ann.type;

            return `
                <div class="announcement-hero-slide ${ann.type.toLowerCase()}">
                    <div class="announcement-hero-badge">
                        <i class='bx ${icon}'></i>
                        <span>${label}</span>
                    </div>
                    <div class="announcement-hero-text">
                        ${ann.text}
                    </div>
                    ${ann.ctaText ? `
                        <div class="announcement-hero-action">
                            <a href="${ann.ctaLink || '#'}" target="_blank" class="announcement-hero-cta">
                                <span>${ann.ctaText}</span>
                                <i class='bx bx-right-arrow-alt'></i>
                            </a>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');

        // Controls
        const prev = document.getElementById('announcement-prev');
        const next = document.getElementById('announcement-next');

        if (this.announcements.length > 1) {
            prev.classList.remove('hidden');
            next.classList.remove('hidden');
        } else {
            prev.classList.add('hidden');
            next.classList.add('hidden');
        }

        this.currentAnnIndex = 0;
        this.updateSliderPos();
    },

    nextAnnouncement() {
        this.currentAnnIndex = (this.currentAnnIndex + 1) % this.announcements.length;
        this.updateSliderPos();
    },

    prevAnnouncement() {
        this.currentAnnIndex = (this.currentAnnIndex - 1 + this.announcements.length) % this.announcements.length;
        this.updateSliderPos();
    },

    updateSliderPos() {
        const slider = document.getElementById('announcement-slider');
        slider.style.transform = `translateX(-${this.currentAnnIndex * 100}%)`;
    },

    async dismissAnnouncement() {
        const ann = this.announcements[this.currentAnnIndex];
        if (!ann) return;
        await this.dismissAnnouncementById(ann.id);
    },
    async loadStats() {
        try {
            const res = await fetch(`${API_URL}/plans/stats`, {
                headers: { 'Authorization': `Bearer ${Auth.getToken()}` }
            });
            const data = await res.json();

            const { limits, usage } = data;
            this.currentPlanName = limits.name || 'Free';

            // Badge do Plano
            const badge = document.getElementById('user-plan-badge');
            badge.textContent = this.currentPlanName;
            badge.className = `plan-badge ${this.currentPlanName.toLowerCase()}`;

            // Update Stats
            this.animateProgress('req-month', usage.reqsMonth, limits.reqMonth, usage.monthPercentage);
            this.animateProgress('req-min', usage.reqsMinute, limits.reqMin, usage.minutePercentage);

            document.getElementById('max-page-size').textContent = `${limits.maxPageSize} registros`;
            document.getElementById('max-date-range').textContent = `${limits.maxDateRangeDays} dias`;

        } catch (e) {
            console.error('Erro ao carregar stats', e);
        }
    },
    async loadPlans() {
        try {
            const res = await fetch(`${API_URL}/plans`, {
                headers: { 'Authorization': `Bearer ${Auth.getToken()}` }
            });
            const plans = await res.json();
            const grid = document.querySelector('.upgrade-grid');

            grid.innerHTML = plans.map(p => {
                const isCurrent = p.name === this.currentPlanName;
                let rawVal = p.price;
                if (typeof rawVal === 'object' && rawVal !== null && 'd' in rawVal) {
                    rawVal = rawVal.d ? rawVal.d[0] : Number(rawVal);
                }
                const numPrice = rawVal !== null && rawVal !== undefined ? Number(rawVal) : NaN;
                const hasValidPrice = !isNaN(numPrice);
                const formattedPrice = hasValidPrice
                    ? (numPrice === 0 ? '0,00' : numPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }))
                    : 'Sob Consulta';

                const formattedReqMonth = (p.reqMonth || 0).toLocaleString('pt-BR');

                return `
                    <div class="card upgrade-card ${p.name === 'Advanced' ? 'featured' : ''} ${isCurrent ? 'current' : ''}">
                        ${isCurrent ? '<div class="current-plan-banner">SEU PLANO ATUAL</div>' : ''}
                        <div class="plan-header">
                            <h2 class="plan-title">${p.name}</h2>
                            <div class="plan-price">
                                ${hasValidPrice ? '<span class="currency">R$</span>' : ''}
                                <span class="amount">${formattedPrice}</span>
                            </div>
                        </div>
                        <p class="plan-description">${p.description || 'Plano ideal para suas necessidades de integração.'}</p>
                        <ul class="plan-features">
                            <li><strong>${formattedReqMonth}</strong> req/mês</li>
                            <li>Limite de <strong>${p.maxPageSize || 0}</strong> registros</li>
                            <li>Range de <strong>${p.maxDateRangeDays || 0}</strong> dias</li>
                        </ul>
                    </div>
                `;
            }).join('');
        } catch (e) {
            console.error('Erro ao carregar planos', e);
        }
    },
    animateProgress(id, current, limit, percentage) {
        const currentEl = document.getElementById(`${id}-current`);
        const limitEl = document.getElementById(`${id}-limit`);
        const barEl = document.getElementById(`${id}-bar`);

        if (currentEl) currentEl.textContent = current.toLocaleString();
        if (limitEl) limitEl.textContent = limit.toLocaleString();

        if (barEl) {
            barEl.style.width = '0%';
            setTimeout(() => {
                barEl.style.width = `${Math.min(100, percentage)}%`;
                if (percentage > 90) barEl.style.background = 'var(--danger)';
            }, 100);
        }
    },
    switchTab(tabId, updateHash = true) {
        // Se não houver tabId (ex: hash vazio), usa 'guide'
        if (!tabId) tabId = 'guide';

        // Update Buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`.tab-btn[onclick*="${tabId}"]`);
        if (activeBtn) activeBtn.classList.add('active');

        // Update Content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        const activeContent = document.getElementById(`tab-${tabId}`);
        if (activeContent) activeContent.classList.add('active');

        // Update URL Hash
        if (updateHash) {
            window.location.hash = tabId;
        }
    },
    toggleAccordion(header) {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');

        // Fecha outros itens (estilo Sanfona)
        document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

        if (!isActive) {
            item.classList.add('active');
        }
    },
    async confirmRotation() {
        const confirmed = confirm("TEM CERTEZA? Sua senha atual deixará de funcionar imediatamente em todos os sistemas integrados.");
        if (!confirmed) return;

        const btn = document.getElementById('btn-rotate-password') || document.querySelector('.btn-rotate');
        const originalHtml = btn ? btn.innerHTML : '';
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Processando...";
        }

        try {
            const res = await fetch(`${API_URL}/users/me/rotate-password`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${Auth.getToken()}` }
            });

            if (res.ok) {
                const data = await res.json();
                document.getElementById('rotation-action-box').classList.add('hidden');
                document.getElementById('new-password-box').classList.remove('hidden');
                document.getElementById('new-password-value').textContent = data.password;
            } else {
                alert('Erro ao rotacionar senha. Tente novamente mais tarde.');
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = originalHtml;
                }
            }
        } catch (e) {
            alert('Erro de conexão.');
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = originalHtml;
            }
        }
    },
    copyText(text, message) {
        navigator.clipboard.writeText(text).then(() => {
            // Feedback visual simples
            const feedback = document.createElement('div');
            feedback.style.position = 'fixed';
            feedback.style.bottom = '20px';
            feedback.style.right = '20px';
            feedback.style.background = 'var(--primary)';
            feedback.style.color = '#000';
            feedback.style.padding = '12px 24px';
            feedback.style.borderRadius = '8px';
            feedback.style.fontWeight = 'bold';
            feedback.style.zIndex = '9999';
            feedback.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
            feedback.textContent = message || 'Copiado com sucesso!';
            document.body.appendChild(feedback);
            setTimeout(() => feedback.remove(), 2000);
        });
    },
    copyNewPassword() {
        const pass = document.getElementById('new-password-value').textContent;
        this.copyText(pass, 'Senha copiada com sucesso!');
    },
    async loadUptimeStatus() {
        try {
            // Usando o novo endpoint interno (sem prefixo api/v1)
            const res = await fetch('/status/data');
            if (res.ok) {
                const data = await res.json();
                const statusEl = document.getElementById('uptime-status');
                if (statusEl && data.current) {
                    const isUp = data.current.apiStatus === 'UP';
                    statusEl.innerHTML = isUp
                        ? '<span style="color: #10b981; font-weight: 700;">● Online</span>'
                        : '<span style="color: #ef4444; font-weight: 700;">● Offline</span>';
                }
            }
        } catch (e) {
            console.error('Erro ao carregar status do sistema', e);
        }
    }
};

// Events
document.getElementById('login-form').onsubmit = async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('remember-me')?.checked;

    try {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Basic ' + btoa(username + ':' + password)
            }
        });

        if (res.ok) {
            const data = await res.json();
            Auth.setToken(data.access_token);
            if (rememberMe) {
                localStorage.setItem('refresh_token', data.refresh_token);
            } else {
                localStorage.removeItem('refresh_token');
            }
            Auth.check();
        } else {
            document.getElementById('login-error').classList.remove('hidden');
        }
    } catch (err) {
        alert('Erro ao conectar com o servidor');
    }
};

// Start
Auth.check();

// Handle Hash Change
window.onhashchange = () => {
    const hash = window.location.hash.replace('#', '');
    UI.switchTab(hash, false);
};

const ScopeExpansion = {
    user: null,
    catalog: [
        { resource: 'Produtos', prefix: 'tenant.products', actions: ['read', 'create', 'update'] },
        { resource: 'Lojas', prefix: 'tenant.stores', actions: ['read'] },
        { resource: 'Grupos de Produtos', prefix: 'tenant.groups', actions: ['read', 'create', 'update'] },
        { resource: 'Marcas de Produtos', prefix: 'tenant.brands', actions: ['read', 'create', 'update'] },
        { resource: 'Vendas', prefix: 'tenant.orders', actions: ['read', 'create'] },
        { resource: 'Formas de Pagamento', prefix: 'tenant.payment-methods', actions: ['read'] },
        { resource: 'Planos de Pagamento', prefix: 'tenant.payment-plans', actions: ['read'] },
        { resource: 'Contas a Receber', prefix: 'tenant.account-receivable', actions: ['read', 'create', 'update'] },
        { resource: 'Contas a Pagar', prefix: 'tenant.account-payable', actions: ['read', 'create', 'update'] },
        { resource: 'Compras', prefix: 'tenant.purchases', actions: ['read'] },
        { resource: 'Entradas Fiscais', prefix: 'tenant.fiscal-entries', actions: ['read'] },
        { resource: 'Clientes', prefix: 'tenant.clients', actions: ['read', 'create', 'update'] },
        { resource: 'Funcionários', prefix: 'tenant.employees', actions: ['read'] },
        { resource: 'Fornecedores', prefix: 'tenant.suppliers', actions: ['read'] },
        { resource: 'Prestadores de Serviço', prefix: 'tenant.service-providers', actions: ['read'] },
        { resource: 'Entregas', prefix: 'tenant.deliveries', actions: ['read', 'create', 'update', 'delete'] },
        { resource: 'Acertos', prefix: 'tenant.adjustments', actions: ['read'] },
        { resource: 'Ordens de Produção', prefix: 'tenant.production-orders', actions: ['read', 'create'] },
        { resource: 'Propostas', prefix: 'tenant.proposals', actions: ['read', 'create', 'update'] },
        { resource: 'Cidades', prefix: 'tenant.cities', actions: ['read'] },
        { resource: 'Call Center', prefix: 'tenant.call-centers', actions: ['read'] },
        { resource: 'Classificação Tributária IBS/CBS', prefix: 'tenant.tax-classifications', actions: ['read'] },
        { resource: 'Centros de Custo', prefix: 'tenant.cost-centers', actions: ['read'] },
    ],
    actionLabels: {
        read: 'Visualizar',
        create: 'Criar',
        update: 'Editar',
        delete: 'Excluir',
    },
    actionToPerm: {
        read: 'view',
        create: 'create',
        update: 'update',
        delete: 'delete',
    },

    init(user) {
        this.user = user;
        this.renderCatalog();
        this.loadMine();
    },

    hasPermission(prefix, action) {
        if (!this.user || !Array.isArray(this.user.permissions)) return false;
        const permAction = this.actionToPerm[action] || action;
        return (
            this.user.permissions.includes(`${prefix}.${permAction}`) ||
            this.user.permissions.includes(`${prefix}.manage`)
        );
    },

    togglePanel(forceState) {
        const panel = document.getElementById('scope-expansion-panel');
        if (!panel) return;
        const show = typeof forceState === 'boolean' ? forceState : panel.classList.contains('hidden');
        panel.classList.toggle('hidden', !show);
        if (show) {
            this.renderCatalog();
        }
    },

    renderCatalog() {
        const container = document.getElementById('scope-expansion-catalog');
        if (!container) return;

        container.innerHTML = this.catalog.map((item) => {
            const checkboxes = item.actions.map((act) => {
                const granted = this.hasPermission(item.prefix, act);
                const label = this.actionLabels[act] || act;
                if (granted) {
                    return `
                        <label style="display: flex; align-items: center; gap: 6px; font-size: 0.82rem; color: var(--text-muted); opacity: 0.7; cursor: not-allowed;">
                            <input type="checkbox" checked disabled />
                            <span>${label}</span>
                            <span style="font-size: 0.7rem; background: rgba(16,185,129,0.18); color: var(--primary); padding: 1px 6px; border-radius: 4px;">Liberado</span>
                        </label>
                    `;
                }
                return `
                    <label style="display: flex; align-items: center; gap: 6px; font-size: 0.85rem; color: #fff; cursor: pointer;">
                        <input type="checkbox" class="scope-exp-cb" data-resource="${item.resource}" value="${act}" />
                        <span>${label}</span>
                    </label>
                `;
            }).join('');

            return `
                <div style="background: rgba(0,0,0,0.22); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 12px;">
                    <div style="font-weight: 600; color: #fff; margin-bottom: 8px; font-size: 0.92rem;">${item.resource}</div>
                    <div style="display: flex; flex-direction: column; gap: 6px;">${checkboxes}</div>
                </div>
            `;
        }).join('');
    },

    async submit(event) {
        event.preventDefault();
        const feedback = document.getElementById('scope-expansion-feedback');
        const btn = document.getElementById('btn-submit-scope-expansion');
        const objective = document.getElementById('scope-expansion-objective')?.value?.trim() || '';

        const grouped = new Map();
        document.querySelectorAll('.scope-exp-cb:checked').forEach((cb) => {
            const res = cb.getAttribute('data-resource');
            const act = cb.value;
            if (!grouped.has(res)) grouped.set(res, []);
            grouped.get(res).push(act);
        });

        if (grouped.size === 0) {
            feedback.innerHTML = `<span style="color: #f87171;">Selecione ao menos uma permissão bloqueada para solicitar.</span>`;
            return;
        }

        const modules = Array.from(grouped.keys());
        const scopes = Array.from(grouped.entries()).map(([resource, actions]) => ({ resource, actions }));

        btn.disabled = true;
        btn.textContent = 'Enviando...';
        feedback.innerHTML = '';

        try {
            const res = await fetch('/integration/scope-expansion', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${Auth.getToken()}`,
                },
                body: JSON.stringify({ modules, scopes, objective }),
            });

            if (res.ok) {
                feedback.innerHTML = `<span style="color: var(--primary);">Solicitação enviada com sucesso! Nossa equipe analisará seu pedido.</span>`;
                document.getElementById('scope-expansion-form').reset();
                this.renderCatalog();
                await this.loadMine();
                setTimeout(() => this.togglePanel(false), 1200);
            } else {
                const err = await res.json().catch(() => ({}));
                feedback.innerHTML = `<span style="color: #f87171;">${err.message || 'Erro ao enviar solicitação.'}</span>`;
            }
        } catch (e) {
            feedback.innerHTML = `<span style="color: #f87171;">Erro de conexão ao enviar solicitação.</span>`;
        } finally {
            btn.disabled = false;
            btn.textContent = 'Enviar Solicitação';
        }
    },

    async loadMine() {
        const list = document.getElementById('my-scope-expansions-list');
        if (!list) return;

        try {
            const res = await fetch('/integration/scope-expansion/mine', {
                headers: { 'Authorization': `Bearer ${Auth.getToken()}` },
            });
            if (!res.ok) return;

            const items = await res.json();
            if (!items || items.length === 0) {
                list.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem; margin: 0;">Você ainda não possui solicitações de expansão de escopo.</p>`;
                return;
            }

            const statusLabels = {
                PENDING: { text: 'PENDENTE', color: '#f59e0b' },
                APPROVED: { text: 'APROVADO', color: '#10b981' },
                REJECTED: { text: 'RECUSADO', color: '#ef4444' },
            };

            list.innerHTML = items.map((item) => {
                const st = statusLabels[item.status] || { text: item.status, color: '#94a3b8' };
                const scopesHtml = (item.scopes || [])
                    .map((s) => `<span class="perm-tag" style="margin-right: 6px; margin-bottom: 4px;"><strong>${s.resource}:</strong> ${(s.actions || []).map((a) => this.actionLabels[a] || a).join(', ')}</span>`)
                    .join('');
                return `
                    <div style="background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 12px; margin-bottom: 10px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                            <span style="font-size: 0.78rem; font-weight: 700; color: ${st.color}; border: 1px solid ${st.color}; padding: 2px 8px; border-radius: 6px;">${st.text}</span>
                            <small style="color: var(--text-muted);">${new Date(item.createdAt).toLocaleDateString('pt-BR')}</small>
                        </div>
                        <div style="display: flex; flex-wrap: wrap; margin-bottom: 6px;">${scopesHtml}</div>
                        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">${item.objective}</p>
                        ${item.status === 'REJECTED' && item.rejectionReason ? `<p style="font-size: 0.82rem; color: #f87171; margin: 6px 0 0 0;"><strong>Motivo:</strong> ${item.rejectionReason}</p>` : ''}
                    </div>
                `;
            }).join('');
        } catch (err) {
            console.error('Erro ao carregar solicitações de expansão:', err);
        }
    },
};
