document.addEventListener('DOMContentLoaded', function() {
  // Carrega as transações do localStorage
  const transacoes = JSON.parse(localStorage.getItem('minhasTransacoes')) || [];

  // Calcula os totais
  const totalEntrada = transacoes.filter(t => t.tipo === 'entrada')
    .reduce((acc, t) => acc + t.valor, 0);

  const totalSaida = transacoes.filter(t => t.tipo === 'saida')
    .reduce((acc, t) => acc + t.valor, 0);

  const saldoFinal = totalEntrada - totalSaida;

  // Atualiza os elementos HTML
  document.getElementById('totalEntradas').textContent = totalEntrada.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  document.getElementById('totalSaidas').textContent = totalSaida.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  document.getElementById('totalGeral').textContent = saldoFinal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // Gera o gráfico
  const ctx = document.getElementById('graficoResumo').getContext('2d');
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Entradas', 'Saídas'],
      datasets: [{
        data: [totalEntrada, totalSaida],
        backgroundColor: ['#4CAF50', '#F44336'],
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' },
      }
    }
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const transacoes = JSON.parse(localStorage.getItem('minhasTransacoes')) || [];
  const filtroMes = document.getElementById('filtroMes');

  function filtrarTransacoesPorMes(mesAno) {
    if (!mesAno) return transacoes;
    // mesAno formato: "2025-09"
    return transacoes.filter(t => t.data.startsWith(mesAno));
  }

  function atualizarResumo(mesAno) {
    const filtradas = filtrarTransacoesPorMes(mesAno);

    const totalEntrada = filtradas.filter(t => t.tipo === 'entrada')
      .reduce((acc, t) => acc + t.valor, 0);

    const totalSaida = filtradas.filter(t => t.tipo === 'saida')
      .reduce((acc, t) => acc + t.valor, 0);

    const saldoFinal = totalEntrada - totalSaida;

    document.getElementById('totalEntradas').textContent = totalEntrada.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    document.getElementById('totalSaidas').textContent = totalSaida.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    document.getElementById('totalGeral').textContent = saldoFinal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    // Atualiza gráfico
    const ctx = document.getElementById('graficoResumo').getContext('2d');
    if (window.graficoResumo) window.graficoResumo.destroy();
    window.graficoResumo = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Entradas', 'Saídas'],
        datasets: [{
          data: [totalEntrada, totalSaida],
          backgroundColor: ['#4CAF50', '#F44336'],
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' },
          title: {
            display: true,
            text: 'Resumo de Entradas e Saídas'
          }
        }
      }
    });
  }

  // Inicializa com todos os dados
  atualizarResumo();

  // Atualiza ao mudar o filtro
  filtroMes.addEventListener('change', function() {
    atualizarResumo(this.value);
  });
});
