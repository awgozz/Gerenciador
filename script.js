

/**
REFERENCIADO ELEMENTOS 
 */
const formulario = document.getElementById('transacao-form');
const tbody = document.getElementById('transacao-tbody');
const atualizarTotalBtn = document.getElementById('atualizar-total');


console.log("Script carregado com sucesso!");

/** Array para Armazenar as transações */
let transacoes = [];
let editaIndice = null;


/**Função para salvar no local storage */
function SalvarLocalStorage() {
  localStorage.setItem('minhasTransacoes', JSON.stringify(transacoes));
}

/**Função para carregar do Local Storage */
function carregarLocalStorage() {
  const dadosSalvos = localStorage.getItem('minhasTransacoes');
  if (dadosSalvos) {
    transacoes = JSON.parse(dadosSalvos);
    renderizarTransacoes();
    atualizarTotais();
  }
}



/** * Função para adicionar uma transação
 */

function renderizarTransacoes() {
  tbody.innerHTML = '';
  transacoes.forEach((transacao, indice) => {
    const tr = document.createElement('tr');
    const [ano, mes, dia] = transacao.data.split('-');
    const dataFormatada = `${dia}/${mes}/${ano}`;

    if (editaIndice == indice) {
      // Modo edição inline só para o campo valor
      tr.innerHTML = `
        <td>${dataFormatada}</td>
        <td>${transacao.categoria.toUpperCase()}</td>
        <td>
          <input type="number" id="edit-valor" value="${transacao.valor}" step="0.01">
        </td>
        <td>${transacao.tipo.toUpperCase()}</td>
        <td>
          <button class="btn btn-success salvar" data-indice="${indice}">💾</button>
          <button class="btn btn-secondary cancelar" data-indice="${indice}">❌</button>
        </td>
      `;
    } else {
      tr.innerHTML = `
        <td>${dataFormatada}</td>
        <td>${transacao.categoria.toUpperCase()}</td>
        <td>${transacao.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
        <td>${transacao.tipo.toUpperCase()}</td>
        <td>
          <button class="btn btn-primary editar" data-indice="${indice}">✏️</button>
          <button class="btn btn-danger deletar" data-indice="${indice}">🗑️</button>
        </td>
      `;
    }
    tbody.appendChild(tr);
  });

  // Evento deletar
  document.querySelectorAll(".deletar").forEach(btn => {
    btn.onclick = function() {
      const i = this.getAttribute("data-indice");
      transacoes.splice(i, 1);
      editaIndice = null;
      renderizarTransacoes();
      SalvarLocalStorage();
      atualizarTotais();
    };
  });

  // Evento editar
  document.querySelectorAll(".editar").forEach(btn => {
    btn.onclick = function() {
      editaIndice = this.getAttribute("data-indice");
      renderizarTransacoes();
    };
  });

  // Evento salvar edição inline
  document.querySelectorAll(".salvar").forEach(btn => {
    btn.onclick = function() {
      const i = this.getAttribute("data-indice");
      const novoValor = parseFloat(document.getElementById('edit-valor').value.replace(',', '.'));
      transacoes[i].valor = novoValor;
      editaIndice = null;
      renderizarTransacoes();
      SalvarLocalStorage();
      atualizarTotais();
    };
  });

  // Evento cancelar edição inline
  document.querySelectorAll(".cancelar").forEach(btn => {
    btn.onclick = function() {
      editaIndice = null;
      renderizarTransacoes();
    };
  });
}

function atualizarTotais() {
  // aqui vamos calcular e mostrar os totais
  const totalEntrada = transacoes.filter(t => t.tipo === 'entrada')
    .reduce((acc, t) => acc + t.valor, 0);

  const totalSaida = transacoes.filter(t => t.tipo === 'saida')
    .reduce((acc, t) => acc + t.valor, 0);

  const saldoFinal = totalEntrada - totalSaida;
  const totalEntradaFormatado = totalEntrada.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const totalSaidaFormatado = totalSaida.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const saldoFinalFormatado = saldoFinal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  if (saldoFinal < 0) {
    document.getElementById('totalGeral').style.color = 'red', fontWeight = 'bold' ;
  } else {
    document.getElementById('totalGeral').style.color = 'green', fontWeight = 'bold' ;
  }
  // Atualiza os elementos HTML com os totais
  document.getElementById('totalEntradas').textContent = totalEntradaFormatado;
  document.getElementById('totalSaidas').textContent = totalSaidaFormatado;
  document.getElementById('totalGeral').textContent = saldoFinalFormatado;
  
}

formulario.addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o envio do formulário
    
    const categoria = document.getElementById('categoria').value;
    const valor = parseFloat(document.getElementById('valor').value.replace(',', '.')); 
    const tipo = document.getElementById('tipo').value; 
    const data = document.getElementById('data').value;
    
    const transacao = { 
        categoria: categoria,
        valor: valor,
        tipo: tipo,
        data: data
    };

    // Verifica se estamos editando uma transação
    if (editaIndice !== null) {
        transacoes[editaIndice] = transacao; // Atualiza a transação existente
        editaIndice = null; // Reseta o índice de edição
    }
    else {
      transacoes.push(transacao);
    } // Adiciona uma nova transação
    formulario.reset(); // Limpa o formulário
    renderizarTransacoes();
    SalvarLocalStorage();
    atualizarTotais();

});

carregarLocalStorage();