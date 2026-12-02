import { Chart, BarController, BarElement, LineController, LineElement, PointElement, DoughnutController, PieController, ArcElement, CategoryScale, LinearScale, LogarithmicScale, TimeScale, Tooltip, Legend, Filler } from 'chart.js';
Chart.register(BarController, BarElement, LineController, LineElement, PointElement, DoughnutController, PieController, ArcElement, CategoryScale, LinearScale, LogarithmicScale, Tooltip, Legend, Filler);
Chart.defaults.font.family = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
Chart.defaults.color = '#475467';
Chart.defaults.borderColor = '#e4e7ec';
let live = [];
export const destroyCharts = () => { live.forEach((c) => c.destroy()); live = []; };
export function mk(canvas, cfg) { if (!canvas) return null; const c = new Chart(canvas, cfg); live.push(c); return c; }
export { Chart };
