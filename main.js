const SENHA_GERAL = "123";
const SENHA_FINANCEIRA = "999";

// DADOS (CARREGA DO CELULAR)
let membros = JSON.parse(localStorage.getItem('membros')) || [];
let celulas = JSON.parse(localStorage.getItem('celulas')) || [];
let oracoes = JSON.parse(localStorage.getItem('oracoes')) || [];
let cultos = JSON.parse(localStorage.getItem('cultos')) || [];
let eventos = JSON.parse(localStorage.getItem('eventos')) || [];
let saldo = parseFloat(localStorage.getItem('saldo')) || 0;
let historicoFin = JSON.parse(localStorage.getItem('historicoFin')) || [];

const versiculos = [
    {t: "O Senhor é o meu pastor, nada me faltará.", r: "Salmos 23:1"},
    {t: "Tudo posso naquele que me fortalece.", r: "Filipenses 4:13"},
    {t: "Lâmpada para os meus pés é tua palavra e luz para o meu caminho.", r: "Salmos 119:105"},
    {t: "Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.", r: "Salmos 46:1"},
    {t: "Buscai primeiro o Reino de Deus e a sua justiça.", r: "Mateus 6:33"},
    {t: "Confia no Senhor de todo o teu coração.", r: "Provérbios 3:5"}
];

window.onload = () => {
    loadChurchSettings();
    const v = versiculos[Math.floor(Math.random() * versiculos.length)];
    document.getElementById('verse-text').innerText = v.t;
    document.getElementById('verse-ref').innerText = v.r;
    renderMembros();
    renderCelulas();
    renderOrações();
    renderAgenda();
};

function checkLogin() {
    if(document.getElementById('login-pass').value === SENHA_GERAL) {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('main-app').style.display = 'block';
    } else { alert("Senha Incorreta!"); }
}

// MEMBROS
function addMember() {
    const nome = document.getElementById('member-name').value;
    const cat = document.getElementById('member-category').value;
    const cargo = document.getElementById('member-role').value;
    const nasc = document.getElementById('member-birth').value;
    if(nome) {
        membros.push({ nome, cat, cargo, nasc });
        localStorage.setItem('membros', JSON.stringify(membros));
        renderMembros();
        document.getElementById('member-name').value = '';
    }
}

function renderMembros(filtro = "") {
    const lista = document.getElementById('member-list');
    lista.innerHTML = "";
    membros.filter(m => m.nome.toLowerCase().includes(filtro.toLowerCase())).forEach((m, i) => {
        lista.innerHTML += `<li>
            <div><strong>[${m.cat}] ${m.nome.toUpperCase()}</strong><br><small>${m.cargo}</small></div>
            <button class="btn-excluir" onclick="deleteItem('membros', ${i})">X</button>
        </li>`;
    });
}

function searchMember() { renderMembros(document.getElementById('search-member').value); }

// AGENDA
function addCulto() {
    const dia = document.getElementById('culto-dia').value;
    if(dia) {
        cultos.push(dia);
        localStorage.setItem('cultos', JSON.stringify(cultos));
        renderAgenda();
        document.getElementById('culto-dia').value = '';
    }
}

function addEvent() {
    const tipo = document.getElementById('event-type').value;
    const nome = document.getElementById('event-name').value;
    const data = document.getElementById('event-date').value;
    if(nome) {
        eventos.push({ tipo, nome, data });
        localStorage.setItem('eventos', JSON.stringify(eventos));
        renderAgenda();
        document.getElementById('event-name').value = '';
    }
}

function renderAgenda() {
    document.getElementById('culto-list').innerHTML = cultos.map((c, i) => `<li>${c} <button class="btn-excluir" onclick="deleteItem('cultos', ${i})">X</button></li>`).join('');
    document.getElementById('event-list').innerHTML = eventos.map((e, i) => `<li><div><strong>(${e.tipo}) ${e.nome}</strong><br><small>${e.data}</small></div><button class="btn-excluir" onclick="deleteItem('eventos', ${i})">X</button></li>`).join('');
}

// FINANCEIRO
function authFinanceiro() {
    if(document.getElementById('fin-pass').value === SENHA_FINANCEIRA) {
        document.getElementById('fin-auth').style.display = 'none';
        document.getElementById('fin-content').style.display = 'block';
        updateFinanceDisplay();
    } else { alert("Senha Errada!"); }
}

function updateFinanceDisplay() {
    document.getElementById('prev-balance').innerText = saldo.toFixed(2);
    document.getElementById('total-finance').innerText = saldo.toFixed(2);
}

function addCash() {
    const diz = parseFloat(document.getElementById('cash-tithe').value) || 0;
    const ofe = parseFloat(document.getElementById('cash-offering').value) || 0;
    if(diz > 0 || ofe > 0) {
        saldo += (diz + ofe);
        historicoFin.push({ data: new Date().toISOString(), diz, ofe });
        localStorage.setItem('saldo', saldo);
        localStorage.setItem('historicoFin', JSON.stringify(historicoFin));
        updateFinanceDisplay();
        document.getElementById('cash-tithe').value = '';
        document.getElementById('cash-offering').value = '';
        alert("Entrada registrada!");
    }
}

// CÉLULAS E ORAÇÕES
function addCell() {
    const nome = document.getElementById('cell-name').value;
    const dir = document.getElementById('cell-leader').value;
    if(nome) {
        celulas.push({ nome, dir });
        localStorage.setItem('celulas', JSON.stringify(celulas));
        renderCelulas();
        document.getElementById('cell-name').value = '';
    }
}

function renderCelulas() {
    document.getElementById('cell-list').innerHTML = celulas.map((c, i) => `<li><div><strong>${c.nome}</strong><br><small>${c.dir}</small></div><button class="btn-excluir" onclick="deleteItem('celulas', ${i})">X</button></li>`).join('');
}

function addPrayer() {
    const nome = document.getElementById('prayer-name').value;
    const pedido = document.getElementById('prayer-request').value;
    if(nome && pedido) {
        oracoes.push({ nome, pedido, atendido: false });
        localStorage.setItem('oracoes', JSON.stringify(oracoes));
        renderOrações();
        document.getElementById('prayer-name').value = '';
    }
}

function renderOrações() {
    document.getElementById('prayer-list').innerHTML = oracoes.map((o, i) => `
        <div class="lista-dados ${o.atendido ? 'atendido-sim' : ''}" style="padding:10px; border:1px solid #ddd; border-radius:8px; margin-top:8px;">
            <strong>${o.nome}</strong>: ${o.pedido} <br>
            <button onclick="toggleAtendido(${i})">${o.atendido ? '✅ Atendido' : '⏳ Marcar Atendido'}</button>
            <button onclick="deleteItem('oracoes', ${i})">X</button>
        </div>`).join('');
}

function toggleAtendido(i) {
    oracoes[i].atendido = !oracoes[i].atendido;
    localStorage.setItem('oracoes', JSON.stringify(oracoes));
    renderOrações();
}

// RELATÓRIO COMPLETO
function gerarRelatorio(tipo) {
    const hoje = new Date();
    const atendidas = oracoes.filter(o => o.atendido).length;
    let r = `📋 *RELATÓRIO ${tipo.toUpperCase()}*\n⛪ *${(localStorage.getItem('churchName') || "Igreja").toUpperCase()}*\n`;
    r += `------------------------------\n`;
    r += `👥 Membros: ${membros.length}\n`;
    r += `🏠 Células: ${celulas.length}\n`;
    r += `📅 Eventos: ${eventos.length}\n`;
    r += `🙏 Orações: ${oracoes.length} (${atendidas} atendidas)\n`;
    r += `------------------------------\n`;
    r += `💰 *SALDO ATUAL: R$ ${saldo.toFixed(2)}*\n`;
    r += `------------------------------\n`;
    document.getElementById('report-text').value = r;
    document.getElementById('btn-copy').style.display = 'block';
}

function copiarRelatorio() {
    const t = document.getElementById('report-text'); t.select();
    document.execCommand('copy'); alert("Relatório Copiado!");
}

// SISTEMA GERAL
function deleteItem(tipo, index) {
    if(confirm("Deseja excluir?")) {
        let arr = eval(tipo);
        arr.splice(index, 1);
        localStorage.setItem(tipo, JSON.stringify(arr));
        location.reload();
    }
}

function showTab(id) {
    document.querySelectorAll('.tab').forEach(t => t.style.display = 'none');
    document.getElementById('tab-' + id).style.display = 'block';
}

function loadChurchSettings() {
    document.getElementById('church-name').innerText = localStorage.getItem('churchName') || "Nome da Igreja";
    if(localStorage.getItem('churchLogo')) document.getElementById('app-logo').src = localStorage.getItem('churchLogo');
}

function editChurchName() {
    const n = prompt("Novo nome da Igreja:");
    if(n) { localStorage.setItem('churchName', n); document.getElementById('church-name').innerText = n; }
}

function uploadLogo(event) {
    const reader = new FileReader();
    reader.onload = e => { localStorage.setItem('churchLogo', e.target.result); document.getElementById('app-logo').src = e.target.result; };
    reader.readAsDataURL(event.target.files[0]);
}

function logout() { location.reload(); }