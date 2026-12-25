'use strict';

// OnePay Premium (fase 0): dados fictícios separados da marcação.
// Nenhuma movimentação financeira acontece aqui; são simuladores.
const SUBSCRIPTIONS = [
  ['Streaming de vídeo', 39.9],
  ['Streaming de música', 21.9],
  ['App de treino esquecido', 29.9],
  ['Armazenamento em nuvem', 12.9],
  ['Clube de compras', 19.9],
];

const PRODUCTS = [
  ['💳', 'Conta + Pix inteligente', 'Pix com agenda, limites por pessoa, alerta de golpe e comprovante organizado por finalidade.'],
  ['🪪', 'Cartão que se adapta', 'Limite dinâmico por categoria, cartão virtual por assinatura e cashback que vira investimento.'],
  ['📈', 'Investir sem virar trader', 'Carteiras por objetivo, Tesouro, CDB, fundos e previdência com explicação em linguagem simples.'],
  ['₿', 'Cripto com educação', 'Compra programada, custódia parceira regulada, risco explicado e nada de promessa de ganho.'],
  ['👨‍👩‍👧', 'Família', 'Contas para filhos com limites, metas compartilhadas e mesada educativa.'],
  ['🧾', 'Autônomo e MEI', 'Receba, separe imposto, emita relatórios e saiba seu lucro real sem planilha.'],
  ['✈️', 'Viagem', 'Conta global, câmbio transparente, seguro viagem e salas VIP nos planos superiores.'],
  ['🛡️', 'Proteção sob demanda', 'Seguro celular, vida e residencial que liga e desliga quando você precisa.'],
  ['🎓', 'Aprender fazendo', 'Trilhas curtas com seu próprio dinheiro como exemplo, sem jargão e sem empurrar produto.'],
];

const PLANS = [
  ['Essencial', 0, ['Conta e Pix', 'Cartão virtual', 'Radar de assinaturas básico', 'Metas e cofrinhos']],
  ['Plus', 19.9, ['Piloto automático', 'Open Finance completo', 'Cashback que investe', 'Cancelamento assistido']],
  ['Premium', 49.9, ['Tudo do Plus', 'Conta global e viagem', 'Seguros sob demanda', 'Gerente digital prioritário', 'Relatórios patrimoniais']],
  ['Família/Empresa', 89.9, ['Até 5 pessoas ou MEI', 'Limites e aprovações', 'Imposto separado automático', 'Suporte humano dedicado']],
];

const money = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Radar de Assinaturas
const subsBox = document.getElementById('subs');
const saveOut = document.getElementById('save');
function calcSavings() {
  let monthly = 0;
  subsBox.querySelectorAll('input:checked').forEach((input) => { monthly += Number(input.dataset.value); });
  saveOut.textContent = `${money(monthly * 12)}/ano`;
}
SUBSCRIPTIONS.forEach(([name, value]) => {
  const label = el('label', 'subitem');
  const left = el('span');
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.dataset.value = String(value);
  input.addEventListener('change', calcSavings);
  left.append(input, document.createTextNode(` ${name}`));
  label.append(left, el('strong', '', `${money(value)}/mês`));
  subsBox.append(label);
});

// Piloto automático
const range = document.getElementById('range');
const rangeLabel = document.getElementById('rangeLabel');
const rangeMoney = document.getElementById('rangeMoney');
function renderRange() {
  rangeLabel.textContent = `${range.value}% da renda organizada automaticamente`;
  rangeMoney.textContent = money(6000 * Number(range.value) / 100);
}
range.addEventListener('input', renderRange);
renderRange();

// Produtos
const productsBox = document.getElementById('products');
PRODUCTS.forEach(([icon, title, text]) => {
  const card = el('article', 'card');
  const iconNode = el('p', 'icon', icon);
  iconNode.setAttribute('aria-hidden', 'true');
  card.append(iconNode, el('h3', '', title), el('p', '', text));
  productsBox.append(card);
});

// Planos
const plansBox = document.getElementById('plans');
const monthlyBtn = document.getElementById('monthlyBtn');
const annualBtn = document.getElementById('annualBtn');
let cycle = 'monthly';
function renderPlans() {
  plansBox.replaceChildren();
  PLANS.forEach(([name, price, features], index) => {
    const value = cycle === 'monthly' ? price : price * 0.8;
    const card = el('article', index === 2 ? 'plan hot' : 'plan');
    const list = el('ul');
    features.forEach((feature) => list.append(el('li', '', feature)));
    card.append(
      el('h3', '', name),
      el('p', 'price', money(value)),
      el('small', 'muted', cycle === 'monthly' ? 'por mês' : 'por mês no plano anual'),
      list,
    );
    plansBox.append(card);
  });
  monthlyBtn.classList.toggle('on', cycle === 'monthly');
  annualBtn.classList.toggle('on', cycle === 'annual');
  monthlyBtn.setAttribute('aria-pressed', String(cycle === 'monthly'));
  annualBtn.setAttribute('aria-pressed', String(cycle === 'annual'));
}
monthlyBtn.addEventListener('click', () => { cycle = 'monthly'; renderPlans(); });
annualBtn.addEventListener('click', () => { cycle = 'annual'; renderPlans(); });
renderPlans();

// Modo jovem / Modo simples (acessibilidade para pessoas mais velhas)
const youngModeBtn = document.getElementById('youngModeBtn');
const simpleModeBtn = document.getElementById('simpleModeBtn');
function setMode(simple) {
  document.body.classList.toggle('simple', simple);
  youngModeBtn.classList.toggle('on', !simple);
  simpleModeBtn.classList.toggle('on', simple);
  youngModeBtn.setAttribute('aria-pressed', String(!simple));
  simpleModeBtn.setAttribute('aria-pressed', String(simple));
}
youngModeBtn.addEventListener('click', () => setMode(false));
simpleModeBtn.addEventListener('click', () => setMode(true));
