// Script principal para Baterias On
//
// Este arquivo é uma conversão direta do script JavaScript original para
// TypeScript. As principais diferenças são:
//   • Os dados de baterias agora são carregados a partir de um arquivo JSON
//     (data/baterias.json) usando fetch() em vez de depender de uma
//     variável global definida em um arquivo .js separado.
//   • Algumas anotações de tipo foram adicionadas nas variáveis mais
//     importantes para tornar o código compatível com TypeScript sem
//     comprometer a lógica existente.
//
// Nota: como o código original já era compatível com JavaScript moderno,
// ele permanece funcional quando compilado para JavaScript ES6.
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// Dados carregados do arquivo JSON
let data = [];
let vehiclesList = [];
let selectedCity = null;
let userLocation = null;
let selectedVehicle = null;
// === Ícones estáticos ===
// Os ícones são incorporados como Data URIs para evitar problemas de
// caminhos em ambientes diferentes (file://, GitHub Pages, Vercel etc.).
const ICONS = {
    pin: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiA+CiAgPHBhdGggZmlsbD0iIzFFNUNCRiIgZD0iTTEyIDJDOC4xMyAyIDUgNS4xMyA1IDljMCA1LjI1IDcgMTMgNyAxM3M3LTcuNzUgNy0xM2MwLTMuODctMy4xMy03LTctN3ptMCA5LjVjLTEuMzggMC0yLjUtMS4xMi0yLjUtMi41czEuMTItMi41IDIuNS0yLjUgMi41IDEuMTIgMi41IDIuNS0xLjEyIDIuNS0yLjUgMi41eiIvPgo8L3N2Zz4=',
    battery: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZmlsbD0iIzFFNUNCRiIgZD0iTTgwIDk2YzAtMTcuNyAxNC4zLTMyIDMyLTMybDY0IDBjMTcuNyAwIDMyIDE0LjMgMzIgMzJsOTYgMGMwLTE3LjcgMTQuMy0zMiAzMi0zMmw2NCAwYzE3LjcgMCAzMiAxNC4zIDMyIDMybDE2IDBjMzUuMyAwIDY0IDI4LjcgNjQgNjRsMCAyMjRjMCAzNS4zLTI4LjcgNjQtNjQgNjRMNjQgNDQ4Yy0zNS4zIDAtNjQtMjguNy02NC02NEwwIDE2MGMwLTM1LjMgMjguNy02NCA2NC02NGwxNiAwem0zMDQgOTZjMC04LjgtNy4yLTE2LTE2LTE2cy0xNiA3LjItMTYgMTZsMCAzMi0zMiAwYy04LjggMC0xNiA3LjItMTYgMTZzNy4yIDE2IDE2IDE2bDMyIDAgMCAzMmMwIDguOCA3LjIgMTYgMTYgMTZzMTYtNy4yIDE2LTE2bDAtMzIgMzIgMGM4LjggMCAxNi03LjIgMTYtMTZzLTcuMi0xNi0xNi0xNmwtMzIgMCAwLTMyek04MCAyNDBjMCA4LjggNy4yIDE2IDE2IDE2bDk2IDBjOC44IDAgMTYtNy4yIDE2LTE2cy03LjItMTYtMTYtMTZsLTk2IDBjLTguOCAwLTE2IDcuMi0xNiAxNnoiLz48L3N2Zz4=',
    card: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgPgogIDwhLS0gQSBzdHlsaXplZCBjcmVkaXQvZGViaXQgY2FyZCBpY29uIGluIGJyYW5kIGJsdWUgd2l0aCB3aGl0ZSBzdHJpcGVzIC0tPgogIDxyZWN0IGZpbGw9IiMxRTVDQkYiIHg9IjQiIHk9IjE2IiB3aWR0aD0iNTYiIGhlaWdodD0iMzIiIHJ4PSI0IiAgLz4KICA8cmVjdCB4PSI4IiB5PSIyNCIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjYiICAvPgogIDxyZWN0IHg9IjgiIHk9IjM0IiB3aWR0aD0iMjQiIGhlaWdodD0iNiIgIC8+Cjwvc3ZnPg==',
    shield: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgPgogIDwhLS0gQSBzaW1wbGUgc2hpZWxkIGljb24gcmVwcmVzZW50aW5nIHdhcnJhbnR5LiBUaGUgb3V0ZXIgc2hpZWxkIGlzIGJsdWU7IGlubmVyIHNoYXBlIGlzIHdoaXRlLiAtLT4KICA8cGF0aCBmaWxsPSIjMUU1Q0JGIiBkPSJNMzIgNEwxMiAxMnYyMGMwIDE0IDEwIDI3IDIwIDMwIDEwLTMgMjAtMTYgMjAtMzBWMTJMMzIgNHoiICAvPgogIDxwYXRoIGQ9Ik0zMiAxMEwxNiAxNnYxNmMwIDEwIDcgMjAgMTYgMjIgOS0yIDE2LTEyIDE2LTIyVjE2TDMyIDEweiIgIC8+Cjwvc3ZnPg==',
    discount: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgPgogIDwhLS0gQSBibHVlIHJvdW5kZWQgc3F1YXJlIGNvbnRhaW5pbmcgYSBwZXJjZW50IHN5bWJvbCAtLT4KICA8cmVjdCBmaWxsPSIjMUU1Q0JGIiB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHJ4PSI4IiAgLz4KICA8IS0tIFBlcmNlbnQgc3ltYm9sIGNvbXBvc2VkIG9mIHR3byBjaXJjbGVzIGFuZCBhIGRpYWdvbmFsIGxpbmUgLS0+CiAgPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iNiIgIC8+CiAgPGNpcmNsZSBjeD0iNDQiIGN5PSI0NCIgcj0iNiIgIC8+CiAgPGxpbmUgeDE9IjI0IiB5MT0iMjQiIHgyPSI0MCIgeTI9IjQwIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iNiIgLz4KPC9zdmc+'
};
// Variáveis globais adicionais
let selectedBattery = null;
let batteryOptionsList = [];
// Lista de cidades atendidas
const cities = [
    'Rio Branco, AC',
    'Maceió, AL',
    'Macapá, AP',
    'Manaus, AM',
    'Salvador, BA',
    'Fortaleza, CE',
    'Brasília, DF',
    'Vitória, ES',
    'Goiânia, GO',
    'São Luís, MA',
    'Cuiabá, MT',
    'Campo Grande, MS',
    'Belo Horizonte, MG',
    'Belém, PA',
    'João Pessoa, PB',
    'Curitiba, PR',
    'Recife, PE',
    'Teresina, PI',
    'Rio de Janeiro, RJ',
    'Natal, RN',
    'Porto Velho, RO',
    'Boa Vista, RR',
    'Porto Alegre, RS',
    'Florianópolis, SC',
    'São Paulo, SP',
    'Aracaju, SE',
    'Palmas, TO',
    'Campina Grande, PB'
];
// Elementos da UI
const selectionModal = document.getElementById('selectionModal');
const cityListEl = document.getElementById('cityList');
const cityInput = document.getElementById('cityInput');
const vehicleInput = document.getElementById('vehicleInput');
const vehicleListEl = document.getElementById('vehicleList');
const selectVehicleBtn = document.getElementById('selectVehicle');
const useLocationBtn = document.getElementById('useLocation');
const batteryCard = document.getElementById('batteryCard');
const orderSection = document.getElementById('orderSection');
const orderForm = document.getElementById('orderForm');
const progressSteps = document.querySelectorAll('.progress-step');
const formSteps = document.querySelectorAll('.form-step');
const orderSummary = document.getElementById('orderSummary');
// Carrega dados a partir do arquivo JSON
function loadData() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch('data/baterias.json');
            if (!res.ok) {
                throw new Error('Falha ao carregar dados');
            }
            const json = yield res.json();
            data = json;
        }
        catch (err) {
            console.error('Erro ao carregar dados', err);
            return;
        }
        // Construir lista de veículos únicos (marca + modelo + ano + versao)
        const seen = new Set();
        vehiclesList = data
            .map((item) => {
            const key = `${item.marca} ${item.modelo} ${item.ano} ${item.versao}`;
            if (!seen.has(key)) {
                seen.add(key);
                return {
                    key,
                    marca: item.marca,
                    modelo: item.modelo,
                    ano: item.ano,
                    versao: item.versao,
                    bateria: item.bateria,
                    tecnologia: item.tecnologia,
                    preco: item.preco,
                    garantia: item.garantia,
                    cca: item.cca,
                    peso: item.peso
                };
            }
            return null;
        })
            .filter(Boolean);
        populateVehicleList();
    });
}
// Preenche o datalist de cidades
function populateCityList() {
    if (!cityListEl)
        return;
    cityListEl.innerHTML = '';
    cities.sort().forEach((city) => {
        const option = document.createElement('option');
        option.value = city;
        cityListEl.appendChild(option);
    });
}
// Abre o modal de seleção
function openSelectionModal() {
    selectionModal === null || selectionModal === void 0 ? void 0 : selectionModal.classList.remove('hidden');
    cityInput === null || cityInput === void 0 ? void 0 : cityInput.focus();
}
// Fecha o modal de seleção
function closeSelectionModal() {
    selectionModal === null || selectionModal === void 0 ? void 0 : selectionModal.classList.add('hidden');
}
// Usa geolocalização para preencher cidade (opcional)
function useLocation() {
    if (!navigator.geolocation) {
        alert('Geolocalização não suportada');
        return;
    }
    navigator.geolocation.getCurrentPosition((pos) => {
        userLocation = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
        };
        cityInput.value = 'Minha localização';
    }, () => {
        alert('Não foi possível obter localização');
    });
}
// Preenche o datalist de veículos
function populateVehicleList() {
    if (!vehicleListEl)
        return;
    vehicleListEl.innerHTML = '';
    vehiclesList.forEach((item) => {
        const option = document.createElement('option');
        option.value = item.key;
        vehicleListEl.appendChild(option);
    });
}
// Seleciona veículo via botão
function selectVehicle() {
    const city = cityInput.value.trim();
    if (!city) {
        alert('Selecione uma cidade.');
        return;
    }
    const vehicleKey = vehicleInput.value.trim();
    if (!vehicleKey) {
        alert('Digite e selecione um veículo válido.');
        return;
    }
    const normalize = (str) => {
        return str
            .toLowerCase()
            .normalize('NFD')
            .replace(/[-–—]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    };
    const vKeyNorm = normalize(vehicleKey);
    selectedVehicle = vehiclesList.find((v) => normalize(v.key) === vKeyNorm);
    if (!selectedVehicle) {
        selectedVehicle = vehiclesList.find((v) => normalize(v.key).includes(vKeyNorm));
    }
    if (!selectedVehicle) {
        alert('Veículo não encontrado.');
        return;
    }
    // Gerar opções de baterias para o veículo selecionado
    generateBatteryOptions(selectedVehicle);
    // Exibir cartão de opções e formulário
    openOrderSection();
    closeSelectionModal();
}
// Gera as três opções de bateria (premium, intermediária, econômica)
function generateBatteryOptions(vehicle) {
    // Remove bateria selecionada anterior
    batteryOptionsList = [];
    selectedBattery = null;
    const { tecnologia, preco } = vehicle;
    // Calcula preços: premium +30%, eco -10%
    const price = Number(preco);
    const premium = price * 1.3;
    const eco = price * 0.9;
    batteryOptionsList.push({
        category: 'Premium',
        tecnologia: tecnologia,
        price: premium.toFixed(2),
        image: 'assets/bateria_agm.webp'
    });
    batteryOptionsList.push({
        category: 'Intermediária',
        tecnologia: tecnologia,
        price: price.toFixed(2),
        image: 'assets/bateria_efb.webp'
    });
    batteryOptionsList.push({
        category: 'Econômica',
        tecnologia: tecnologia,
        price: eco.toFixed(2),
        image: 'assets/bateria_sli.webp'
    });
    renderBatteryOptions();
}
// Renderiza cartões de opção de bateria
function renderBatteryOptions() {
    if (!batteryCard)
        return;
    batteryCard.innerHTML = '';
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'battery-options';
    batteryOptionsList.forEach((opt) => {
        var _a;
        const card = document.createElement('div');
        card.className = 'battery-card';
        card.innerHTML = `
      <div class="battery-card-header">
        <img class="battery-image" src="${opt.image}" alt="Bateria ${opt.category}" />
        <div>
          <h4>${opt.category}</h4>
          <p class="installments"><span class="highlight-orange">12x</span> de R$ ${(Number(opt.price) / 12).toFixed(2)}</p>
          <p class="battery-price">R$ ${opt.price}</p>
          <p class="cash-label">à vista</p>
        </div>
      </div>
      <button class="btn-order-battery">Selecionar</button>
    `;
        (_a = card.querySelector('.btn-order-battery')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', () => {
            selectedBattery = opt;
            showSingleBatteryCard();
        });
        optionsContainer.appendChild(card);
    });
    batteryCard.appendChild(optionsContainer);
}
// Mostra cartão único da bateria selecionada e exibe formulário
function showSingleBatteryCard() {
    var _a;
    if (!batteryCard || !selectedBattery)
        return;
    batteryCard.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'battery-card single-selected';
    const price = selectedBattery.price;
    card.innerHTML = `
    <div class="battery-card-header">
      <img class="battery-image" src="${selectedBattery.image}" alt="Bateria ${selectedBattery.category}" />
      <div>
        <h4>${selectedBattery.category}</h4>
        <p class="installments"><span class="highlight-orange">12x</span> de R$ ${(Number(price) / 12).toFixed(2)}</p>
        <p class="battery-price">R$ ${price}</p>
        <p class="cash-label">à vista</p>
      </div>
    </div>
    <button class="btn-order-battery" id="changeBattery">Trocar bateria</button>
  `;
    (_a = card.querySelector('#changeBattery')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', () => {
        // volta para as três opções
        renderBatteryOptions();
    });
    batteryCard.appendChild(card);
    orderSection === null || orderSection === void 0 ? void 0 : orderSection.classList.add('selected-battery');
}
// Abre a seção do pedido
function openOrderSection() {
    orderSection === null || orderSection === void 0 ? void 0 : orderSection.classList.remove('hidden');
    orderSection === null || orderSection === void 0 ? void 0 : orderSection.scrollIntoView({ behavior: 'smooth' });
}
// Navegação entre passos do formulário
function goToStep(stepIndex) {
    formSteps.forEach((step, idx) => {
        step.classList.toggle('hidden', idx !== stepIndex);
    });
    progressSteps.forEach((step, idx) => {
        if (idx < stepIndex) {
            step.classList.add('completed');
        }
        else {
            step.classList.remove('completed');
        }
    });
}
// Configura eventos do formulário
function setupFormNavigation() {
    const toStep2Btn = document.getElementById('toStep2');
    const toStep3Btn = document.getElementById('toStep3');
    const backTo1Btn = document.getElementById('backTo1');
    const backTo2Btn = document.getElementById('backTo2');
    if (toStep2Btn)
        toStep2Btn.addEventListener('click', () => goToStep(1));
    if (toStep3Btn)
        toStep3Btn.addEventListener('click', () => goToStep(2));
    if (backTo1Btn)
        backTo1Btn.addEventListener('click', () => goToStep(0));
    if (backTo2Btn)
        backTo2Btn.addEventListener('click', () => goToStep(1));
    // Exibir/ocultar campos de agendamento
    const deliveryRadios = document.querySelectorAll('input[name="deliveryTime"]');
    deliveryRadios.forEach((radio) => {
        radio.addEventListener('change', () => {
            const scheduleFields = document.getElementById('scheduleFields');
            if (radio.value === 'agendar') {
                scheduleFields === null || scheduleFields === void 0 ? void 0 : scheduleFields.classList.remove('hidden');
            }
            else {
                scheduleFields === null || scheduleFields === void 0 ? void 0 : scheduleFields.classList.add('hidden');
            }
        });
    });
}
// Envio do formulário de pedido
function setupFormSubmission() {
    orderForm === null || orderForm === void 0 ? void 0 : orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Pedido realizado com sucesso! Em breve entraremos em contato.');
        // Limpa seção e volta ao topo
        orderSection === null || orderSection === void 0 ? void 0 : orderSection.classList.add('hidden');
        selectedBattery = null;
        batteryOptionsList = [];
        selectedVehicle = null;
        batteryCard.innerHTML = '';
        goToStep(0);
    });
}
// Inicializa eventos e dados ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    var _a, _b, _c, _d, _e;
    populateCityList();
    loadData();
    // Eventos de abertura/fechamento do modal
    (_a = document.getElementById('ctaStart')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', openSelectionModal);
    (_b = document.getElementById('heroOrder')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', openSelectionModal);
    (_c = document.getElementById('stepsOrder')) === null || _c === void 0 ? void 0 : _c.addEventListener('click', openSelectionModal);
    (_d = document.getElementById('heroPrices')) === null || _d === void 0 ? void 0 : _d.addEventListener('click', openSelectionModal);
    (_e = document.getElementById('closeSelection')) === null || _e === void 0 ? void 0 : _e.addEventListener('click', closeSelectionModal);
    selectVehicleBtn === null || selectVehicleBtn === void 0 ? void 0 : selectVehicleBtn.addEventListener('click', selectVehicle);
    useLocationBtn === null || useLocationBtn === void 0 ? void 0 : useLocationBtn.addEventListener('click', useLocation);
    setupFormNavigation();
    setupFormSubmission();
});
