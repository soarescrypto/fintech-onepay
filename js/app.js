'use strict';

// Protótipo: ações ainda não conectadas a nenhum serviço financeiro.
// O feedback usa textContent (sem inserir HTML de dados externos).
const status = document.getElementById('prototype-status');

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('.prototype-action');
  if (!trigger || !status) return;
  const action = trigger.dataset.action || 'Esta função';
  status.textContent = `${action}: função demonstrativa do protótipo, ainda não disponível.`;
});
