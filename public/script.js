const cpuCtx = document.getElementById("cpuChart").getContext("2d");
const memCtx = document.getElementById("memChart").getContext("2d");

const cpuData = { labels: [], datasets: [{ label: "CPU %", data: [] }] };
const memData = { labels: [], datasets: [{ label: "Memory %", data: [] }] };

const cpuChart = new Chart(cpuCtx, { type: "line", data: cpuData });
const memChart = new Chart(memCtx, { type: "line", data: memData });

async function fetchMetrics() {
  const res = await fetch("/metrics");
  const data = await res.json();

  document.getElementById("os").innerText = `Running on ${data.os}`;
  const time = new Date().toLocaleTimeString();

  if (cpuData.labels.length > 20) {
    cpuData.labels.shift();
    cpuData.datasets[0].data.shift();
    memData.labels.shift();
    memData.datasets[0].data.shift();
  }

  cpuData.labels.push(time);
  memData.labels.push(time);
  cpuData.datasets[0].data.push(data.cpu);
  memData.datasets[0].data.push(data.memoryUsed);

  cpuChart.update();
  memChart.update();
}

setInterval(fetchMetrics, 2000);
fetchMetrics();