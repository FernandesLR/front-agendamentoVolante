/**
 * CONFIGURAÇÃO DA API
 * Mantenha USE_MOCK_DATA = true enquanto estiver testando com dados fakes.
 * Quando o back-end estiver pronto, mude para false e ajuste a BASE_URL.
 */
const API_CONFIG = {
    BASE_URL: 'http://localhost:3000/api',
    USE_MOCK_DATA: true
};

// ==========================================
// BANCO DE DADOS FAKE (6 MESES COMPLETOS)
// ==========================================
const FAKE_DB = {
    '2026-10': [
        { id: 101, clinica: 'Clínica Pet Care Jardins', atendimentos: 8, data: '05/10/2026', valor: 3600, status: 'pago' },
        { id: 102, clinica: 'Hospital Vet Sul', atendimentos: 6, data: '10/10/2026', valor: 2750, status: 'pago' },
        { id: 103, clinica: 'Centro Veterinário Brooklin', atendimentos: 5, data: '12/10/2026', valor: 1800, status: 'pago' },
        { id: 104, clinica: 'Vet & Cia Moema', atendimentos: 3, data: '15/10/2026', valor: 1200, status: 'pago' },
        { id: 105, clinica: 'Clínica Bicho Feliz', atendimentos: 4, data: 'Prev. 25/10/2026', valor: 1950, status: 'pendente' },
        { id: 106, clinica: 'Espaço Animal Vila Olímpia', atendimentos: 2, data: 'Prev. 28/10/2026', valor: 1150, status: 'pendente' }
    ],
    '2026-09': [
        { id: 91, clinica: 'Clínica Pet Care Jardins', atendimentos: 9, data: '05/09/2026', valor: 4100, status: 'pago' },
        { id: 92, clinica: 'Hospital Vet Sul', atendimentos: 8, data: '10/09/2026', valor: 3600, status: 'pago' },
        { id: 93, clinica: 'Vet & Cia Moema', atendimentos: 5, data: '15/09/2026', valor: 2200, status: 'pago' },
        { id: 94, clinica: 'Clínica Bicho Feliz', atendimentos: 3, data: 'Prev. 25/09/2026', valor: 1500, status: 'pendente' }
    ],
    '2026-08': [
        { id: 81, clinica: 'Hospital Vet Sul', atendimentos: 10, data: '10/08/2026', valor: 4500, status: 'pago' },
        { id: 82, clinica: 'Centro Veterinário Brooklin', atendimentos: 7, data: '12/08/2026', valor: 3100, status: 'pago' },
        { id: 83, clinica: 'Espaço Animal Vila Olímpia', atendimentos: 5, data: '20/08/2026', valor: 2500, status: 'pago' }
    ],
    '2026-07': [
        { id: 71, clinica: 'Clínica Pet Care Jardins', atendimentos: 11, data: '05/07/2026', valor: 4950, status: 'pago' },
        { id: 72, clinica: 'Hospital Vet Sul', atendimentos: 8, data: '10/07/2026', valor: 3650, status: 'pago' },
        { id: 73, clinica: 'Vet & Cia Moema', atendimentos: 5, data: '18/07/2026', valor: 2400, status: 'pago' }
    ],
    '2026-06': [
        { id: 61, clinica: 'Clínica Pet Care Jardins', atendimentos: 9, data: '05/06/2026', valor: 4050, status: 'pago' },
        { id: 62, clinica: 'Centro Veterinário Brooklin', atendimentos: 7, data: '12/06/2026', valor: 3150, status: 'pago' },
        { id: 63, clinica: 'Clínica Bicho Feliz', atendimentos: 5, data: '22/06/2026', valor: 2300, status: 'pago' }
    ],
    '2026-05': [
        { id: 51, clinica: 'Hospital Vet Sul', atendimentos: 8, data: '10/05/2026', valor: 3600, status: 'pago' },
        { id: 52, clinica: 'Vet & Cia Moema', atendimentos: 6, data: '15/05/2026', valor: 2700, status: 'pago' },
        { id: 53, clinica: 'Espaço Animal Vila Olímpia', atendimentos: 4, data: '25/05/2026', valor: 1900, status: 'pago' }
    ]
};

const MESES_LABELS = [
    { mes: '2026-05', label: 'Mai' },
    { mes: '2026-06', label: 'Jun' },
    { mes: '2026-07', label: 'Jul' },
    { mes: '2026-08', label: 'Ago' },
    { mes: '2026-09', label: 'Set' },
    { mes: '2026-10', label: 'Out' }
];

// Estado da tela
const estado = {
    mesSelecionado: '2026-10',
    filtroStatus: 'todos',
    dadosAtuais: null
};

// ==========================================
// 1. SERVIÇO DE DADOS (FETCH + MOCK)
// ==========================================
const FinanceiroService = {
    async buscarDados(mes) {
        if (!API_CONFIG.USE_MOCK_DATA) {
            const response = await fetch(`${API_CONFIG.BASE_URL}/financeiro?mes=${mes}`, {
                headers: {
                    'Content-Type': 'application/json'
                    // 'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            if (!response.ok) throw new Error('Falha ao buscar dados no servidor.');
            return await response.json();
        }

        // Calcula o histórico dinamicamente com base no FAKE_DB
        const historico = MESES_LABELS.map(item => {
            const lista = FAKE_DB[item.mes] || [];
            const total = lista.reduce((soma, r) => soma + r.valor, 0);
            const temPendencia = lista.some(r => r.status === 'pendente');
            return { mes: item.mes, label: item.label, total, temPendencia };
        });

        return Promise.resolve({
            historico,
            repasses: FAKE_DB[mes] || []
        });
    },

    async registrarPagamento(id) {
        if (!API_CONFIG.USE_MOCK_DATA) {
            const response = await fetch(`${API_CONFIG.BASE_URL}/financeiro/repasses/${id}/pagar`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                    // 'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ status: 'pago', dataPagamento: new Date().toISOString() })
            });
            if (!response.ok) throw new Error('Falha ao confirmar pagamento.');
            return await response.json();
        }

        // Atualiza no FAKE_DB
        const lista = FAKE_DB[estado.mesSelecionado] || [];
        const repasse = lista.find(item => item.id === id);
        if (repasse) {
            repasse.status = 'pago';
            repasse.data = new Date().toLocaleDateString('pt-BR');
        }
        return Promise.resolve({ ok: true });
    }
};

// ==========================================
// 2. FUNÇÕES DE RENDERIZAÇÃO
// ==========================================
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function atualizarKPIs(repasses) {
    const total = repasses.reduce((acc, item) => acc + item.valor, 0);
    const pagos = repasses.filter(item => item.status === 'pago');
    const pendentes = repasses.filter(item => item.status === 'pendente');

    const valorPago = pagos.reduce((acc, item) => acc + item.valor, 0);
    const valorPendente = pendentes.reduce((acc, item) => acc + item.valor, 0);
    const totalAtendimentos = repasses.reduce((acc, item) => acc + item.atendimentos, 0);

    const pctPago = total > 0 ? Math.round((valorPago / total) * 100) : 0;
    const pctPendente = total > 0 ? 100 - pctPago : 0;

    document.getElementById('kpi-total').textContent = formatarMoeda(total);
    document.getElementById('kpi-total-desc').textContent = `${totalAtendimentos} atendimentos realizados no mês`;

    document.getElementById('kpi-recebido').textContent = formatarMoeda(valorPago);
    document.getElementById('kpi-recebido-pct').textContent = `${pctPago}%`;
    document.getElementById('kpi-recebido-desc').textContent = `${pagos.length} clínica(s) com repasse concluído`;

    document.getElementById('kpi-pendente').textContent = formatarMoeda(valorPendente);
    document.getElementById('kpi-pendente-pct').textContent = `${pctPendente}%`;
    document.getElementById('kpi-pendente-desc').textContent = `${pendentes.length} clínica(s) aguardando pagamento`;
}

function atualizarGrafico(historico) {
    const container = document.getElementById('grafico-barras');
    container.innerHTML = '';

    const maiorValor = Math.max(...historico.map(h => h.total), 1);

    historico.forEach(item => {
        const alturaPct = Math.round((item.total / maiorValor) * 85) + 10;
        const selecionado = item.mes === estado.mesSelecionado;
        const valorFormatado = (item.total / 1000).toFixed(1).replace('.', ',');

        let corBarra = 'bg-blue-200 group-hover:bg-blue-400';
        if (selecionado) {
            corBarra = 'bg-blue-600';
        } else if (item.temPendencia) {
            corBarra = 'bg-amber-400 group-hover:bg-amber-500';
        }

        const coluna = document.createElement('div');
        coluna.className = 'flex flex-col items-center gap-2 h-full justify-end cursor-pointer group';
        coluna.innerHTML = `
            <span class="text-xs font-semibold ${selecionado ? 'text-blue-600 opacity-100' : 'text-slate-500 opacity-0 group-hover:opacity-100'} transition">
                R$ ${valorFormatado}k
            </span>
            <div class="w-full max-w-[44px] ${corBarra} rounded-t-lg transition-all duration-300" style="height: ${alturaPct}%;"></div>
            <span class="text-xs ${selecionado ? 'text-blue-600 font-bold' : 'text-slate-500 font-medium'}">
                ${item.label}
            </span>
        `;

        coluna.addEventListener('click', () => mudarMes(item.mes));
        container.appendChild(coluna);
    });
}


function atualizarTabela(repasses) {
    const tbody = document.getElementById('tabela-repasses');
    tbody.innerHTML = '';

    const listaFiltrada = repasses.filter(item => {
        if (estado.filtroStatus === 'todos') return true;
        return item.status === estado.filtroStatus;
    });

    if (listaFiltrada.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="py-8 text-center text-slate-400">
                    Nenhum repasse encontrado para este filtro.
                </td>
            </tr>
        `;
        return;
    }

    listaFiltrada.forEach(item => {
        const isPago = item.status === 'pago';
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-50 transition';

        tr.innerHTML = `
            <td class="py-4 px-6 font-medium text-slate-800">${item.clinica}</td>
            <td class="py-4 px-6 text-slate-600">${item.atendimentos} consultas</td>
            <td class="py-4 px-6 text-slate-500">${item.data}</td>
            <td class="py-4 px-6 font-semibold text-slate-800">${formatarMoeda(item.valor)}</td>
            <td class="py-4 px-6">
                ${isPago
                    ? '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">Pago</span>'
                    : '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">Pendente</span>'
                }
            </td>
            <td class="py-4 px-6 text-right">
                ${isPago
                    ? '<span class="text-xs text-slate-400">Concluído</span>'
                    : `<button data-id="${item.id}" class="btn-pagar text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition cursor-pointer">
                        Confirmar Recebimento
                       </button>`
                }
            </td>
        `;

        const btnPagar = tr.querySelector('.btn-pagar');
        if (btnPagar) {
            btnPagar.addEventListener('click', () => confirmarRecebimento(item.id));
        }

        tbody.appendChild(tr);
    });
}

// ==========================================
// 3. CONTROLE DE FLUXO E EVENTOS
// ==========================================
async function renderizarTela() {
    try {
        const dados = await FinanceiroService.buscarDados(estado.mesSelecionado);
        estado.dadosAtuais = dados;

        atualizarKPIs(dados.repasses);
        atualizarGrafico(dados.historico);
        atualizarTabela(dados.repasses);
    } catch (erro) {
        console.error('Erro ao carregar tela financeira:', erro);
    }
}

function mudarMes(novoMes) {
    estado.mesSelecionado = novoMes;
    document.getElementById('mes-select').value = novoMes;
    renderizarTela();
}

async function confirmarRecebimento(id) {
    try {
        await FinanceiroService.registrarPagamento(id);
        await renderizarTela();
    } catch (erro) {
        console.error('Erro ao confirmar recebimento:', erro);
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('mes-select').addEventListener('change', (e) => {
        mudarMes(e.target.value);
    });

    document.getElementById('filtro-status').addEventListener('change', (e) => {
        estado.filtroStatus = e.target.value;
        if (estado.dadosAtuais) {
            atualizarTabela(estado.dadosAtuais.repasses);
        }
    });

    renderizarTela();
});


// Inicialização (com Drawer mobile animado)
document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar-menu');
    const backdrop = document.getElementById('menu-backdrop');
    const btnAbrir = document.getElementById('btn-abrir-menu');
    const btnFechar = document.getElementById('btn-fechar-menu');

    function abrirMenu() {
        sidebar.classList.remove('-translate-x-full');
        backdrop.classList.remove('hidden');
        document.body.classList.add('overflow-hidden'); // Trava scroll do fundo
    }

    function fecharMenu() {
        sidebar.classList.add('-translate-x-full');
        backdrop.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    }

    if (btnAbrir) btnAbrir.addEventListener('click', abrirMenu);
    if (btnFechar) btnFechar.addEventListener('click', fecharMenu);
    if (backdrop) backdrop.addEventListener('click', fecharMenu);

    // Eventos dos filtros da tela
    document.getElementById('mes-select').addEventListener('change', (e) => {
        mudarMes(e.target.value);
    });

    document.getElementById('filtro-status').addEventListener('change', (e) => {
        estado.filtroStatus = e.target.value;
        if (estado.dadosAtuais) {
            atualizarTabela(estado.dadosAtuais.repasses);
        }
    });

    renderizarTela();
});
