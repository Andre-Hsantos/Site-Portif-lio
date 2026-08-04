const visitas = localStorage.getItem('visitas') || 0;
const novoTotal = parseInt(visitas) + 1;
localStorage.setItem('visitas', novoTotal);

document.getElementById('contador-visitas').textContent = novoTotal;