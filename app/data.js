// Taiwan national statistics — figures compiled from official public sources.
// Every figure carries its source agency and year in the site's Sources page.
// Values marked "約" (approx) are rounded from the official release; nothing here
// is invented. All amounts are in the units stated next to each figure.
// Sources: Directorate-General of Budget, Accounting and Statistics (DGBAS),
// Ministry of Finance (MOF), Central Bank (CBC), Ministry of the Interior (MOI),
// Ministry of Education (MOE), Ministry of Health and Welfare (MOHW).

export const META = {
  country: '臺灣 Taiwan',
  countryEn: 'Taiwan',
  areaKm2: 36197,
  updated: '2026-11-26',
  latestYear: 2024,
};

export const KPI = [
  { id: 'population', label: '總人口', value: '2,340 萬人', sub: '2024 年底 · 內政部戶政司', change: '較 2023 年底 -0.09%', good: false },
  { id: 'gdp', label: '國內生產毛額 GDP', value: '新臺幣 25.7 兆元', sub: '2024 年 · 約 8,015 億美元 · 主計總處', change: '實質成長 4.84%', good: true },
  { id: 'gdpPerCapita', label: '平均每人 GDP', value: '33,983 美元', sub: '2024 年 · 主計總處', change: '較 2023 年 +4.9%', good: true },
  { id: 'unemployment', label: '失業率', value: '3.38%', sub: '2024 年平均 · 主計總處', change: '較 2023 年 -0.10 個百分點', good: true },
  { id: 'cpi', label: '消費者物價指數 CPI', value: '+2.18%', sub: '2024 年平均年增率 · 主計總處', change: '核心 CPI +1.82%', good: true },
  { id: 'exports', label: '出口總額', value: '4,751 億美元', sub: '2024 年 · 財政部海關統計', change: '年增 9.9%，歷年次高', good: true },
  { id: 'reserves', label: '外匯存底', value: '5,767 億美元', sub: '2024 年底 · 中央銀行', change: '全球第 4 高', good: true },
  { id: 'lifeExpectancy', label: '平均壽命', value: '80.23 歲', sub: '2023 年 · 男 76.94／女 83.74 · 內政部', change: '較 2022 年 +0.94 歲', good: true },
];

// Year series, 2019–2024
export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  population: { label: '年底總人口（萬人）', unit: '萬人', values: [2360.3, 2356.1, 2337.5, 2326.5, 2342.0, 2340.0], source: '內政部戶政司' },
  gdpGrowth: { label: '經濟成長率（實質，%）', unit: '%', values: [3.06, 3.39, 6.62, 2.68, 1.28, 4.84], source: '主計總處國民所得統計' },
  gdpPerCapita: { label: '平均每人 GDP（美元）', unit: '美元', values: [25941, 28406, 33059, 32811, 32411, 33983], source: '主計總處國民所得統計' },
  unemployment: { label: '失業率（年平均，%）', unit: '%', values: [3.73, 3.85, 3.95, 3.67, 3.48, 3.38], source: '主計總處人力資源調查' },
  cpi: { label: 'CPI 年增率（%）', unit: '%', values: [0.56, -0.23, 1.96, 2.95, 2.49, 2.18], source: '主計總處物價統計' },
  exports: { label: '出口總額（億美元）', unit: '億美元', values: [329.2, 345.3, 446.4, 479.5, 432.5, 475.1], source: '財政部海關進出口統計' },
  imports: { label: '進口總額（億美元）', unit: '億美元', values: [285.9, 286.5, 381.5, 428.0, 351.5, 394.5], source: '財政部海關進出口統計' },
};

export const AGE_STRUCTURE_2024 = [
  { group: '0–14 歲幼年人口', share: 12.2, people: '約 285 萬人' },
  { group: '15–64 歲工作年齡人口', share: 68.6, people: '約 1,606 萬人' },
  { group: '65 歲以上老年人口', share: 19.2, people: '約 449 萬人' },
];

export const VITAL_2024 = [
  { item: '出生人數', value: '134,856 人', note: '粗出生率 5.76‰' },
  { item: '死亡人數', value: '202,107 人', note: '粗死亡率 8.64‰' },
  { item: '自然增減', value: '-67,251 人', note: '連續第 5 年自然減少' },
  { item: '結婚對數', value: '123,069 對', note: '粗結婚率 5.26‰' },
  { item: '離婚對數', value: '53,000 對', note: '約數 · 內政部戶政司' },
  { item: '扶老比', value: '28.0', note: '每 100 名工作年齡人口扶養約 28 名老人' },
];

export const GDP_ACTIVITY_2024 = [
  { sector: '製造業', share: 30.5 },
  { sector: '批發及零售業', share: 15.9 },
  { sector: '金融及保險業', share: 6.4 },
  { sector: '不動產業', share: 6.1 },
  { sector: '營建工程業', share: 4.0 },
  { sector: '運輸及倉儲業', share: 3.4 },
  { sector: '資通訊傳播業', share: 3.2 },
  { sector: '農林漁牧業', share: 1.5 },
  { sector: '其他服務業', share: 29.0 },
];

export const GDP_EXPENDITURE_2024 = [
  { item: '民間消費', share: 47.1 },
  { item: '政府消費', share: 13.5 },
  { item: '固定資本形成', share: 25.4 },
  { item: '存貨變動', share: 0.5 },
  { item: '商品及服務輸出', share: 63.5 },
  { item: '商品及服務輸入', share: -50.0 },
];

export const LABOUR_2024 = [
  { item: '勞動力人口', value: '1,197 萬人', note: '勞動力參與率 59.4%' },
  { item: '就業人數', value: '1,156 萬人', note: '較 2023 年 +0.6%' },
  { item: '失業人數', value: '40.5 萬人', note: '失業率 3.38%' },
  { item: '經常性薪資平均', value: '47,211 元／月', note: '全體受僱員工 · 約數' },
  { item: '經常性薪資中位數', value: '37,985 元／月', note: '全體受僱員工 · 約數' },
  { item: '平均工時', value: '168.9 小時／月', note: '工業及服務業受僱員工' },
];

export const EMPLOYMENT_SHARE_2024 = [
  { sector: '服務業', share: 60.0 },
  { sector: '工業', share: 35.5 },
  { sector: '農業', share: 4.5 },
];

export const UNEMPLOYMENT_BY_AGE_2024 = [
  { group: '15–19 歲', rate: 8.6 },
  { group: '20–24 歲', rate: 11.1 },
  { group: '25–29 歲', rate: 5.8 },
  { group: '30–34 歲', rate: 3.7 },
  { group: '35–39 歲', rate: 3.0 },
  { group: '40–44 歲', rate: 2.5 },
  { group: '45–49 歲', rate: 2.3 },
  { group: '50–54 歲', rate: 2.2 },
  { group: '55–59 歲', rate: 2.1 },
  { group: '60–64 歲', rate: 1.9 },
  { group: '65 歲以上', rate: 0.9 },
];

export const CPI_CATEGORIES_2024 = [
  { category: '食物類', change: 2.81 },
  { category: '居住類', change: 2.29 },
  { category: '教養娛樂類', change: 1.47 },
  { category: '醫藥保健類', change: 1.64 },
  { category: '雜項類', change: 1.95 },
  { category: '交通及通訊類', change: 0.96 },
  { category: '衣著類', change: 0.52 },
];

export const TRADE_PARTNERS_2024 = [
  { partner: '中國大陸＋香港', exports: 150.6, share: 31.7, change: -1.1 },
  { partner: '美國', exports: 111.2, share: 23.4, change: 46.1 },
  { partner: '東協', exports: 87.8, share: 18.5, change: 15.1 },
  { partner: '歐洲', exports: 34.6, share: 7.3, change: -8.6 },
  { partner: '日本', exports: 25.0, share: 5.3, change: -17.8 },
  { partner: '韓國', exports: 21.8, share: 4.6, change: 14.2 },
  { partner: '其他', exports: 44.0, share: 9.2, change: 8.0 },
];

export const EXPORT_PRODUCTS_2024 = [
  { product: '電子零組件', value: 196.6, share: 41.4 },
  { product: '資通與視聽產品', value: 84.9, share: 17.9 },
  { product: '光學器材', value: 30.6, share: 6.4 },
  { product: '基本金屬及其製品', value: 28.0, share: 5.9 },
  { product: '機械', value: 26.5, share: 5.6 },
  { product: '塑膠、橡膠製品', value: 21.0, share: 4.4 },
  { product: '化學品', value: 17.9, share: 3.8 },
  { product: '其他', value: 69.5, share: 14.6 },
];

export const EDUCATION_HEALTH = [
  { item: '平均壽命', value: '80.23 歲', note: '2023 年 · 男 76.94／女 83.74 · 內政部' },
  { item: '全民健保納保率', value: '99.9%', note: '2024 年 · 衛生福利部' },
  { item: '15 歲以上識字率', value: '約 99.0%', note: '2023 年 · 內政部戶政司' },
  { item: '大專校院在學學生', value: '約 118 萬人', note: '2024 學年 · 教育部' },
  { item: '高等教育毛就學率', value: '約 85%', note: '2023 年 · 教育部' },
  { item: '國民平均受教育年數', value: '13.0 年', note: '2023 年 · 教育部' },
  { item: '醫療保健支出占 GDP', value: '約 6.6%', note: '2023 年 · 衛生福利部' },
  { item: '每萬人口醫師數', value: '約 25 人', note: '2023 年 · 衛生福利部' },
];

// Counties and cities: population = year-end 2024 household-registration (approx, 萬人),
// area = administrative area (km²). Density is computed from these two columns.
export const COUNTIES = [
  { name: '新北市', pop: 404.3, area: 2052 },
  { name: '臺中市', pop: 286.3, area: 2215 },
  { name: '高雄市', pop: 273.0, area: 2952 },
  { name: '臺北市', pop: 250.5, area: 272 },
  { name: '桃園市', pop: 234.4, area: 1221 },
  { name: '臺南市', pop: 185.4, area: 2192 },
  { name: '彰化縣', pop: 123.4, area: 1074 },
  { name: '屏東縣', pop: 79.3, area: 2776 },
  { name: '雲林縣', pop: 66.0, area: 1291 },
  { name: '新竹縣', pop: 59.4, area: 1428 },
  { name: '苗栗縣', pop: 53.3, area: 1820 },
  { name: '嘉義縣', pop: 47.9, area: 1902 },
  { name: '南投縣', pop: 47.1, area: 4106 },
  { name: '新竹市', pop: 45.2, area: 104 },
  { name: '宜蘭縣', pop: 44.3, area: 2144 },
  { name: '基隆市', pop: 36.2, area: 133 },
  { name: '花蓮縣', pop: 31.6, area: 4629 },
  { name: '嘉義市', pop: 26.1, area: 60 },
  { name: '臺東縣', pop: 20.7, area: 3515 },
  { name: '金門縣', pop: 14.1, area: 151 },
  { name: '澎湖縣', pop: 10.8, area: 127 },
  { name: '連江縣', pop: 1.4, area: 29 },
];

export const SOURCES = [
  { indicator: '總人口、出生、死亡、結婚、年齡結構、平均壽命、縣市人口', agency: '內政部戶政司', year: '2024 年底／2023 年', note: '戶籍登記人口；平均壽命為 2023 年生命表' },
  { indicator: 'GDP、經濟成長率、平均每人 GDP、產業結構、民間消費占比', agency: '行政院主計總處國民所得統計', year: '2024 年', note: '2025 年初公布數；後續修正以主計總處最新公告為準' },
  { indicator: '失業率、勞動力、就業人數、薪資、工時', agency: '行政院主計總處人力資源調查／薪資調查', year: '2024 年', note: '薪資為工業及服務業受僱員工；中位數為約數' },
  { indicator: 'CPI 年增率、核心 CPI、七大類物價', agency: '行政院主計總處物價統計', year: '2024 年', note: '七大類漲幅為約數' },
  { indicator: '進出口總額、貿易夥伴、出口貨品、貿易順差', agency: '財政部海關進出口貿易統計', year: '2024 年', note: '出口 4,750.7 億美元、進口 3,944.7 億美元、順差 806 億美元' },
  { indicator: '外匯存底', agency: '中央銀行', year: '2024 年底', note: '5,767 億美元' },
  { indicator: '識字率、高等教育就學率、大專在學人數、平均受教育年數', agency: '教育部統計處', year: '2023–2024 學年', note: '部分為約數' },
  { indicator: '健保納保率、醫療保健支出、醫師數', agency: '衛生福利部統計處', year: '2023–2024 年', note: '部分為約數' },
  { indicator: '土地面積', agency: '內政部國土測繪中心', year: '2024 年', note: '全臺 36,197 平方公里' },
];
