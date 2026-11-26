// Router and interactions for the Taiwan national statistics site.
// Hash routes (#/, #/population, ...) render into #view. Tables with class
// "sortable" sort by clicking a header; the regions page adds live search
// and a category filter; the overview trend chart switches metric.
import { ROUTES } from './views.js';
import { SERIES, YEARS, COUNTIES } from './data.js';
import { lineChart } from './charts.js';

const viewEl = document.getElementById('view');

const NAV = [
  ['#/', '總覽'],
  ['#/population', '人口'],
  ['#/economy', '經濟'],
  ['#/labour', '勞動'],
  ['#/prices', '物價'],
  ['#/trade', '貿易'],
  ['#/education', '教育與健康'],
  ['#/regions', '地區縣市'],
  ['#/sources', '資料來源'],
];

function renderNav(current) {
  return NAV.map(([href, label]) =>
    `<a href="${href}"${href === '#/' + current || (current === '/' && href === '#/') ? ' aria-current="page"' : ''}>${label}</a>`).join('');
}

function parseNumberCell(text) {
  const cleaned = text.replace(/[^0-9.\-]/g, '');
  const num = parseFloat(cleaned);
  return Number.isNaN(num) ? text : num;
}

function sortTable(table, colIndex, ascending) {
  const tbody = table.tBodies[0];
  const rows = Array.from(tbody.rows);
  rows.sort((a, b) => {
    const av = parseNumberCell(a.cells[colIndex].textContent.trim());
    const bv = parseNumberCell(b.cells[colIndex].textContent.trim());
    if (typeof av === 'number' && typeof bv === 'number') return ascending ? av - bv : bv - av;
    return ascending ? String(av).localeCompare(String(bv), 'zh-Hant') : String(bv).localeCompare(String(av), 'zh-Hant');
  });
  rows.forEach((row) => tbody.appendChild(row));
}

function wireSortableTables() {
  viewEl.querySelectorAll('table.sortable').forEach((table) => {
    table.querySelectorAll('th[data-sort]').forEach((th) => {
      const col = Number(th.dataset.sort);
      let ascending = true;
      th.setAttribute('tabindex', '0');
      th.setAttribute('title', '點一下排序');
      const doSort = () => {
        sortTable(table, col, ascending);
        table.querySelectorAll('th').forEach((other) => other.removeAttribute('data-dir'));
        th.setAttribute('data-dir', ascending ? 'asc' : 'desc');
        ascending = !ascending;
      };
      th.addEventListener('click', doSort);
      th.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); doSort(); }
      });
    });
  });
}

function wireOverviewSwitch() {
  const slot = document.getElementById('overview-trend');
  if (!slot) return;
  const buttons = viewEl.querySelectorAll('.switch-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((other) => other.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.dataset.metric;
      const series = SERIES[key];
      const colour = { gdpGrowth: '#0f766e', cpi: '#d97706', unemployment: '#be123c', exports: '#1d4ed8' }[key] || '#0f766e';
      slot.innerHTML = lineChart(YEARS.map(String), series.values, { title: series.label + ' 2019–2024', colour });
      const card = slot.closest('.card');
      if (card) {
        const heading = card.querySelector('h2');
        if (heading) heading.textContent = series.label + ' 2019–2024';
        const note = card.querySelector('.card-note');
        if (note) note.textContent = series.unit + ' · ' + series.source;
      }
    });
  });
}

const CITIES = new Set(['臺北市', '新北市', '桃園市', '臺中市', '臺南市', '高雄市']);

function wireRegions() {
  const search = document.getElementById('region-search');
  const filter = document.getElementById('region-filter');
  const table = document.getElementById('regions-table');
  if (!search || !filter || !table) return;
  const apply = () => {
    const q = search.value.trim();
    const mode = filter.value;
    table.querySelectorAll('tbody tr').forEach((row) => {
      const name = row.dataset.name;
      const county = COUNTIES.find((c) => c.name === name);
      let show = true;
      if (q && !name.includes(q)) show = false;
      if (mode === 'city' && !CITIES.has(name)) show = false;
      if (mode === 'county' && CITIES.has(name)) show = false;
      if (mode === 'big' && county && county.pop < 100) show = false;
      row.style.display = show ? '' : 'none';
    });
  };
  search.addEventListener('input', apply);
  filter.addEventListener('change', apply);
}

function render() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1) || '/';
  const route = ROUTES[path] || ROUTES['/'];
  document.title = route.title + ' · 臺灣國家統計站';
  viewEl.innerHTML = route.render();
  document.getElementById('site-nav').innerHTML = renderNav(path);
  wireSortableTables();
  wireOverviewSwitch();
  wireRegions();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
