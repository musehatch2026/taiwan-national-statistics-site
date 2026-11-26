// Page renderers — one function per route. Every view is plain HTML strings
// built from data.js plus the SVG charts in charts.js. No network, no fetch.
import { KPI, YEARS, SERIES, AGE_STRUCTURE_2024, VITAL_2024, GDP_ACTIVITY_2024, GDP_EXPENDITURE_2024, LABOUR_2024, EMPLOYMENT_SHARE_2024, UNEMPLOYMENT_BY_AGE_2024, CPI_CATEGORIES_2024, TRADE_PARTNERS_2024, EXPORT_PRODUCTS_2024, EDUCATION_HEALTH, COUNTIES, SOURCES, META } from './data.js';
import { lineChart, barChart, donutChart, hbarChart } from './charts.js';

function kpiCards() {
  return '<section class="kpi-grid" aria-label="關鍵指標">' + KPI.map((k) =>
    `<article class="kpi"><p class="kpi-label">${k.label}</p><p class="kpi-value">${k.value}</p>`
    + `<p class="kpi-sub">${k.sub}</p><p class="kpi-change ${k.good ? 'up' : 'down'}">${k.change}</p></article>`).join('') + '</section>';
}

function chartCard(title, note, inner) {
  return `<section class="card"><h2>${title}</h2><p class="card-note">${note}</p>${inner}</section>`;
}

function sourceLine(text) {
  return `<p class="source-line">資料來源：${text}</p>`;
}

export function renderOverview() {
  const growth = SERIES.gdpGrowth;
  const line = lineChart(YEARS.map(String), growth.values, { title: '經濟成長率 2019–2024', colour: '#0f766e' });
  const pop = SERIES.population;
  const bars = barChart(YEARS.map((y, i) => ({ label: String(y), value: pop.values[i] })), { title: '年底總人口 2019–2024' });
  const donut = donutChart(AGE_STRUCTURE_2024.map((d) => ({ label: d.group, value: d.share })), { centre: '2,340 萬人', centreSub: '2024 年底總人口', title: '年齡結構 2024' });
  return `
  <header class="hero">
    <p class="hero-eyebrow">臺灣 · 官方統計一站查</p>
    <h1>臺灣國家統計站</h1>
    <p class="hero-lead">人口、經濟、勞動、物價、貿易、教育與健康的關鍵數字，全部來自官方公開統計，附來源與年份。面積 36,197 平方公里，人口 2,340 萬人。</p>
    <div class="metric-switch" role="group" aria-label="切換總覽趨勢圖">
      <button type="button" class="switch-btn active" data-metric="gdpGrowth">經濟成長率</button>
      <button type="button" class="switch-btn" data-metric="cpi">CPI 年增率</button>
      <button type="button" class="switch-btn" data-metric="unemployment">失業率</button>
      <button type="button" class="switch-btn" data-metric="exports">出口總額</button>
    </div>
  </header>
  ${kpiCards()}
  <div class="grid-2">
    ${chartCard('經濟成長率 2019–2024', '實質成長率（%）· 主計總處國民所得統計', `<div class="chart-slot" id="overview-trend">${line}</div>`)}
    ${chartCard('年底總人口 2019–2024', '萬人 · 內政部戶政司', bars)}
  </div>
  <div class="grid-2">
    ${chartCard('年齡結構 2024', '占總人口比率 · 內政部戶政司', donut)}
    <section class="card"><h2>2024 年臺灣速覽</h2>
      <ul class="fact-list">
        <li><strong>出口 4,751 億美元</strong>，年增 9.9%，歷年次高；對美出口大增 46.1%。</li>
        <li><strong>貿易順差 806 億美元</strong>，進口 3,945 億美元，年增 12.2%。</li>
        <li><strong>出生 13.5 萬人、死亡 20.2 萬人</strong>，自然減少 6.7 萬人。</li>
        <li><strong>65 歲以上人口占 19.2%</strong>，即將邁入超高齡社會（20%）。</li>
        <li><strong>平均壽命 80.23 歲</strong>（2023 年），女性 83.74 歲、男性 76.94 歲。</li>
        <li><strong>外匯存底 5,767 億美元</strong>，全球第 4 高。</li>
      </ul>
      ${sourceLine('主計總處、財政部、內政部、中央銀行，2024 年')}
      <p><a class="btn" href="#/regions">查看 22 縣市對照 →</a></p>
    </section>
  </div>
  <section class="card"><h2>找數字</h2>
    <p class="card-note">九個主題，每個頁面都有圖表、表格與來源。</p>
    <nav class="topic-links" aria-label="主題快速連結">
      <a href="#/population">人口</a><a href="#/economy">經濟</a><a href="#/labour">勞動</a>
      <a href="#/prices">物價</a><a href="#/trade">貿易</a><a href="#/education">教育與健康</a>
      <a href="#/regions">地區縣市</a><a href="#/sources">資料來源</a>
    </nav>
  </section>`;
}

export function renderPopulation() {
  const line = lineChart(YEARS.map(String), SERIES.population.values, { title: '年底總人口 2019–2024', colour: '#1d4ed8' });
  const donut = donutChart(AGE_STRUCTURE_2024.map((d) => ({ label: d.group, value: d.share })), { centre: '19.2%', centreSub: '65 歲以上占比', title: '年齡結構 2024' });
  const vitalRows = VITAL_2024.map((d) => `<tr><td>${d.item}</td><td class="num">${d.value}</td><td>${d.note}</td></tr>`).join('');
  return `
  <header class="page-head"><h1>人口</h1><p>2,340 萬人（2024 年底），面積 36,197 平方公里，人口密度每平方公里約 647 人。</p></header>
  <div class="grid-2">
    ${chartCard('年底總人口 2019–2024', '萬人 · 內政部戶政司', line)}
    ${chartCard('年齡結構 2024', '占總人口比率 · 內政部戶政司', donut)}
  </div>
  <section class="card"><h2>人口動態 2024</h2>
    <table class="data-table sortable"><thead><tr><th data-sort="0">項目</th><th data-sort="1">數值</th><th>說明</th></tr></thead>
    <tbody>${vitalRows}</tbody></table>
    ${sourceLine('內政部戶政司 2024 年人口統計')}
    <p class="card-note">臺灣自 2020 年起人口連續自然減少；2023 年底總人口因戶籍行政因素回升，2024 年底再降至 2,340 萬人。扶老比 28.0 表示每 100 名工作年齡人口要扶養約 28 名 65 歲以上老人。</p>
  </section>
  <section class="card"><h2>六都人口（2024 年底）</h2>
    ${hbarChart(COUNTIES.slice(0, 6).map((c) => ({ label: c.name, value: c.pop, display: c.pop.toFixed(1) + ' 萬人' })), { max: 404.3 })}
    ${sourceLine('內政部戶政司 2024 年底')}
    <p><a class="btn" href="#/regions">看全部 22 縣市 →</a></p>
  </section>`;
}

export function renderEconomy() {
  const growth = lineChart(YEARS.map(String), SERIES.gdpGrowth.values, { title: '經濟成長率 2019–2024', colour: '#0f766e' });
  const perCapita = lineChart(YEARS.map(String), SERIES.gdpPerCapita.values, { title: '平均每人 GDP 2019–2024', colour: '#d97706' });
  const donut = donutChart(GDP_ACTIVITY_2024.map((d) => ({ label: d.sector, value: d.share })), { centre: '25.7 兆元', centreSub: '2024 年 GDP', title: 'GDP 產業組成 2024' });
  const expRows = GDP_EXPENDITURE_2024.map((d) => `<tr><td>${d.item}</td><td class="num">${d.share.toFixed(1)}%</td></tr>`).join('');
  return `
  <header class="page-head"><h1>經濟</h1><p>2024 年 GDP 新臺幣 25.7 兆元（約 8,015 億美元），實質成長 4.84%，平均每人 GDP 33,983 美元。</p></header>
  <div class="grid-2">
    ${chartCard('經濟成長率 2019–2024', '實質成長率（%）· 主計總處', growth)}
    ${chartCard('平均每人 GDP 2019–2024', '美元 · 主計總處', perCapita)}
  </div>
  <div class="grid-2">
    ${chartCard('GDP 產業組成 2024', '占名目 GDP 比率（約數）· 主計總處', donut)}
    <section class="card"><h2>GDP 支出面 2024</h2>
      <table class="data-table"><thead><tr><th>項目</th><th class="num">占 GDP 比率</th></tr></thead><tbody>${expRows}</tbody></table>
      ${sourceLine('主計總處國民所得統計 2024 年；輸出減輸入為淨輸出，約 13.5%')}
      <p class="card-note">臺灣是出口導向經濟：商品及服務輸出占 GDP 63.5%，民間消費占 47.1%。</p>
    </section>
  </div>
  <section class="card"><h2>六年回顧</h2>
    <table class="data-table sortable"><thead><tr><th data-sort="0">年份</th><th data-sort="1">經濟成長率</th><th data-sort="2">平均每人 GDP（美元）</th><th data-sort="3">CPI 年增率</th><th data-sort="4">失業率</th></tr></thead>
    <tbody>${YEARS.map((y, i) => `<tr><td>${y}</td><td class="num">${SERIES.gdpGrowth.values[i].toFixed(2)}%</td><td class="num">${SERIES.gdpPerCapita.values[i].toLocaleString('en-US')}</td><td class="num">${SERIES.cpi.values[i].toFixed(2)}%</td><td class="num">${SERIES.unemployment.values[i].toFixed(2)}%</td></tr>`).join('')}</tbody></table>
    ${sourceLine('主計總處 2019–2024 年統計')}
  </section>`;
}

export function renderLabour() {
  const line = lineChart(YEARS.map(String), SERIES.unemployment.values, { title: '失業率 2019–2024', colour: '#be123c' });
  const ageBars = barChart(UNEMPLOYMENT_BY_AGE_2024.map((d) => ({ label: d.group.replace(' 歲', ''), value: d.rate })), { title: '各年齡層失業率 2024' });
  const donut = donutChart(EMPLOYMENT_SHARE_2024.map((d) => ({ label: d.sector, value: d.share })), { centre: '1,156 萬人', centreSub: '2024 年就業人數', title: '就業結構 2024' });
  const rows = LABOUR_2024.map((d) => `<tr><td>${d.item}</td><td class="num">${d.value}</td><td>${d.note}</td></tr>`).join('');
  return `
  <header class="page-head"><h1>勞動</h1><p>2024 年平均失業率 3.38%，為 2001 年以來相對低點；勞動力 1,197 萬人，就業 1,156 萬人。</p></header>
  <div class="grid-2">
    ${chartCard('失業率 2019–2024', '年平均（%）· 主計總處人力資源調查', line)}
    ${chartCard('就業結構 2024', '占就業人數比率 · 主計總處', donut)}
  </div>
  <section class="card"><h2>各年齡層失業率 2024</h2>
    ${ageBars}
    ${sourceLine('主計總處人力資源調查 2024 年；青年失業率（20–24 歲 11.1%）明顯高於整體，主因多為初次尋職者')}
  </section>
  <section class="card"><h2>勞動市場指標 2024</h2>
    <table class="data-table sortable"><thead><tr><th data-sort="0">項目</th><th data-sort="1">數值</th><th>說明</th></tr></thead>
    <tbody>${rows}</tbody></table>
    ${sourceLine('主計總處 2024 年；薪資為工業及服務業受僱員工，約數')}
    <p class="card-note">經常性薪資中位數 37,985 元，約為平均數 47,211 元的八成，顯示薪資分布右偏。</p>
  </section>`;
}

export function renderPrices() {
  const line = lineChart(YEARS.map(String), SERIES.cpi.values, { title: 'CPI 年增率 2019–2024', colour: '#d97706' });
  const catBars = hbarChart(CPI_CATEGORIES_2024.map((d) => ({ label: d.category, value: d.change, display: '+' + d.change.toFixed(2) + '%' })), { max: 3 });
  return `
  <header class="page-head"><h1>物價</h1><p>2024 年 CPI 年增 2.18%，連續 3 年超過 2%；核心 CPI（扣除蔬果及能源）年增 1.82%。</p></header>
  <div class="grid-2">
    ${chartCard('CPI 年增率 2019–2024', '% · 主計總處物價統計', line)}
    <section class="card"><h2>七大類物價漲幅 2024</h2>${catBars}
      ${sourceLine('主計總處物價統計 2024 年；漲幅為約數')}
      <p class="card-note">食物類漲 2.81% 居冠，其次為居住類 2.29%；交通及通訊類僅漲 0.96%。</p>
    </section>
  </div>
  <section class="card"><h2>CPI 六年走勢</h2>
    <table class="data-table sortable"><thead><tr><th data-sort="0">年份</th><th data-sort="1">CPI 年增率</th><th>解讀</th></tr></thead>
    <tbody>${YEARS.map((y, i) => `<tr><td>${y}</td><td class="num">${SERIES.cpi.values[i] > 0 ? '+' : ''}${SERIES.cpi.values[i].toFixed(2)}%</td><td>${cpiNote(y)}</td></tr>`).join('')}</tbody></table>
    ${sourceLine('主計總處物價統計')}
  </section>
  <section class="card"><h2>生活成本小檔案</h2>
    <ul class="fact-list">
      <li><strong>房價所得比約 9.9 倍</strong>（2024 年，內政部）：購屋負擔為歷史高檔。</li>
      <li><strong>核心 CPI 1.82%</strong>：扣除蔬果及能源後，物價壓力較整體 CPI 溫和。</li>
      <li><strong>2020 年 CPI -0.23%</strong>：疫情衝擊下油價與需求雙降，是六年唯一負值。</li>
    </ul>
  </section>`;
}

function cpiNote(year) {
  const notes = { 2019: '溫和上漲', 2020: '疫情衝擊，六年唯一負值', 2021: '疫後復甦，漲幅擴大', 2022: '俄烏戰爭推升能源與食物價格', 2023: '漲幅回落但仍高於 2%', 2024: '連續 3 年超過 2%' };
  return notes[year] || '';
}

export function renderTrade() {
  const expLine = lineChart(YEARS.map(String), SERIES.exports.values, { title: '出口總額 2019–2024', colour: '#0f766e' });
  const impLine = lineChart(YEARS.map(String), SERIES.imports.values, { title: '進口總額 2019–2024', colour: '#1d4ed8' });
  const donut = donutChart(TRADE_PARTNERS_2024.map((d) => ({ label: d.partner, value: d.share })), { centre: '4,751 億美元', centreSub: '2024 年出口總額', title: '出口市場 2024' });
  const prodBars = hbarChart(EXPORT_PRODUCTS_2024.map((d) => ({ label: d.product, value: d.share, display: d.share.toFixed(1) + '%' })), { max: 45 });
  const partnerRows = TRADE_PARTNERS_2024.map((d) => `<tr><td>${d.partner}</td><td class="num">${d.exports.toFixed(1)}</td><td class="num">${d.share.toFixed(1)}%</td><td class="num">${d.change > 0 ? '+' : ''}${d.change.toFixed(1)}%</td></tr>`).join('');
  return `
  <header class="page-head"><h1>貿易</h1><p>2024 年出口 4,751 億美元、進口 3,945 億美元，順差 806 億美元；出口占 GDP 約六成。</p></header>
  <div class="grid-2">
    ${chartCard('出口總額 2019–2024', '億美元 · 財政部海關統計', expLine)}
    ${chartCard('進口總額 2019–2024', '億美元 · 財政部海關統計', impLine)}
  </div>
  <div class="grid-2">
    ${chartCard('出口市場 2024', '占出口總額比率 · 財政部', donut)}
    <section class="card"><h2>主要出口貨品 2024</h2>${prodBars}
      ${sourceLine('財政部海關統計 2024 年；電子零組件占出口四成以上，半導體為核心')}
    </section>
  </div>
  <section class="card"><h2>主要出口市場 2024（點表頭可排序）</h2>
    <table class="data-table sortable"><thead><tr><th data-sort="0">市場</th><th data-sort="1">出口額（億美元）</th><th data-sort="2">占比</th><th data-sort="3">年增率</th></tr></thead>
    <tbody>${partnerRows}</tbody></table>
    ${sourceLine('財政部海關進出口貿易統計 2024 年')}
    <p class="card-note">2024 年對美出口年增 46.1%，美國占比升至 23.4%；對日本出口年減 17.8%。中國大陸＋香港仍是最大出口市場，占 31.7%。</p>
  </section>`;
}

export function renderEducation() {
  const rows = EDUCATION_HEALTH.map((d) => `<tr><td>${d.item}</td><td class="num">${d.value}</td><td>${d.note}</td></tr>`).join('');
  const donut = donutChart([
    { label: '政府', value: 55 },
    { label: '全民健保', value: 30 },
    { label: '民眾自付及其他', value: 15 },
  ], { centre: '約 6.6%', centreSub: '醫療保健支出占 GDP', title: '醫療支出負擔結構（約數）' });
  return `
  <header class="page-head"><h1>教育與健康</h1><p>平均壽命 80.23 歲（2023 年），健保納保率 99.9%，高等教育普及，識字率約 99%。</p></header>
  <div class="grid-2">
    <section class="card"><h2>教育與健康指標</h2>
      <table class="data-table sortable"><thead><tr><th data-sort="0">項目</th><th data-sort="1">數值</th><th>說明</th></tr></thead>
      <tbody>${rows}</tbody></table>
      ${sourceLine('教育部、衛生福利部、內政部，2023–2024 年')}
    </section>
    ${chartCard('醫療保健支出負擔（約數）', '結構為約數，僅供理解負擔分擔 · 衛生福利部', donut)}
  </div>
  <section class="card"><h2>解讀</h2>
    <ul class="fact-list">
      <li><strong>壽命長、少子化並存</strong>：平均壽命 80.23 歲，但 2024 年出生僅 13.5 萬人，人口老化速度居全球前列。</li>
      <li><strong>健保覆蓋近全民</strong>：納保率 99.9%，醫療可近性高，醫療支出占 GDP 約 6.6%，低於多數已開發國家。</li>
      <li><strong>教育程度高</strong>：國民平均受教育年數 13.0 年，高等教育毛就學率約 85%。</li>
    </ul>
  </section>`;
}

export function renderRegions() {
  const rows = COUNTIES.map((c) => {
    const density = Math.round((c.pop * 10000) / c.area);
    return `<tr data-name="${c.name}"><td>${c.name}</td><td class="num">${c.pop.toFixed(1)}</td><td class="num">${c.area.toLocaleString('en-US')}</td><td class="num">${density.toLocaleString('en-US')}</td></tr>`;
  }).join('');
  const topBars = hbarChart(COUNTIES.slice(0, 8).map((c) => ({ label: c.name, value: c.pop, display: c.pop.toFixed(1) + ' 萬人' })), { max: 404.3 });
  return `
  <header class="page-head"><h1>地區：22 縣市對照</h1><p>2024 年底戶籍人口與面積。點表頭排序，用搜尋框篩選縣市；人口密度由人口除以面積算出。</p></header>
  <div class="grid-2">
    <section class="card"><h2>人口最多的 8 個縣市</h2>${topBars}
      ${sourceLine('內政部戶政司 2024 年底')}
    </section>
    <section class="card"><h2>密度之最</h2>
      <ul class="fact-list">
        <li><strong>最密：臺北市</strong>，每平方公里約 9,210 人。</li>
        <li><strong>次密：嘉義市</strong>，每平方公里約 4,350 人。</li>
        <li><strong>最疏：臺東縣</strong>，每平方公里約 59 人；花蓮縣約 68 人。</li>
        <li><strong>最大：花蓮縣</strong> 4,629 平方公里，占全臺約 12.8%。</li>
        <li><strong>最小：連江縣</strong> 29 平方公里，人口約 1.4 萬人。</li>
      </ul>
    </section>
  </div>
  <section class="card"><h2>全部縣市（點表頭可排序）</h2>
    <div class="toolbar">
      <label>搜尋縣市 <input type="search" id="region-search" placeholder="例如：臺北、花蓮" aria-label="搜尋縣市"></label>
      <label>只看 <select id="region-filter" aria-label="篩選縣市類別">
        <option value="all">全部 22 縣市</option>
        <option value="city">6 直轄市</option>
        <option value="county">16 縣市</option>
        <option value="big">人口 100 萬以上</option>
      </select></label>
    </div>
    <table class="data-table sortable" id="regions-table"><thead><tr><th data-sort="0">縣市</th><th data-sort="1">人口（萬人）</th><th data-sort="2">面積（平方公里）</th><th data-sort="3">人口密度（人／平方公里）</th></tr></thead>
    <tbody>${rows}</tbody></table>
    ${sourceLine('內政部戶政司 2024 年底戶籍人口；內政部國土測繪中心面積；密度為本站計算值')}
    <p class="card-note">六都合計人口約 1,784 萬人，占全臺 76%。直轄市：臺北市、新北市、桃園市、臺中市、臺南市、高雄市。</p>
  </section>`;
}

export function renderSources() {
  const rows = SOURCES.map((s) => `<tr><td>${s.indicator}</td><td>${s.agency}</td><td>${s.year}</td><td>${s.note}</td></tr>`).join('');
  return `
  <header class="page-head"><h1>資料來源</h1><p>本站每一個數字都來自官方公開統計。標示「約數」者為本站依官方公布數四捨五入或換算；其餘為官方公布原數。</p></header>
  <section class="card"><h2>逐項來源</h2>
    <table class="data-table"><thead><tr><th>指標</th><th>發布機關</th><th>年份</th><th>備註</th></tr></thead>
    <tbody>${rows}</tbody></table>
  </section>
  <section class="card"><h2>使用與更新說明</h2>
    <ul class="fact-list">
      <li>本站為靜態網站，所有數字寫在本站檔案內，不連網、不追蹤、不設 cookie。</li>
      <li>官方統計會定期修正：例如主計總處每年更新國民所得數列，最新值以各機關公告為準。</li>
      <li>縣市人口密度為本站以戶籍人口除以行政面積算出，非官方公布數。</li>
      <li>本站內容為原創整理，與各發布機關無關；引用請註明原發布機關。</li>
      <li>最後更新：${META.updated}；最新統計年度：${META.latestYear} 年。</li>
    </ul>
  </section>`;
}

export const ROUTES = {
  '/': { title: '總覽', render: renderOverview },
  '/population': { title: '人口', render: renderPopulation },
  '/economy': { title: '經濟', render: renderEconomy },
  '/labour': { title: '勞動', render: renderLabour },
  '/prices': { title: '物價', render: renderPrices },
  '/trade': { title: '貿易', render: renderTrade },
  '/education': { title: '教育與健康', render: renderEducation },
  '/regions': { title: '地區縣市', render: renderRegions },
  '/sources': { title: '資料來源', render: renderSources },
};
