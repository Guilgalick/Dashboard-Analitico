async function initDashboard() {
  const data = await fetchData();

  // Atualizar cards
  document.getElementById('totalVendas').innerText = data.resumo.totalVendas;
  document.getElementById('usuariosAtivos').innerText = data.resumo.usuariosAtivos;
  document.getElementById('crescimento').innerText = data.resumo.crescimento + '%';

   // Inicializar gráfico
  const ctx = document.getElementById('salesChart');
  salesChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.vendasMensais.map(item => item.mes),
      datasets: [{
        label: 'Vendas Mensais',
        data: data.vendasMensais.map(item => item.valor),
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      }
    }
  });

  // Filtro de mês
  const monthFilter = document.getElementById('monthFilter');
  monthFilter.addEventListener('change', () => {
    const selected = monthFilter.value;

    let filteredData = data.vendasMensais;
    if (selected !== 'all') {
      filteredData = data.vendasMensais.filter(item => item.mes === selected);
    }

    updateChart(filteredData);
  });
}

// Função para atualizar o gráfico
function updateChart(filteredData) {
  salesChart.data.labels = filteredData.map(item => item.mes);
  salesChart.data.datasets[0].data = filteredData.map(item => item.valor);
  salesChart.update();

  // Dados do gráfico
  const labels = data.vendasMensais.map(item => item.mes);
  const values = data.vendasMensais.map(item => item.valor);

  const ctx = document.getElementById('salesChart');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Vendas Mensais',
        data: values,
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

initDashboard();