const products = [
  {id:1, category:"laptop", name:"NovaBook Pro 14", price:54999, rating:4.6, emoji:"💻", specs:"Ryzen 7 · 16GB · 512GB SSD", performance:96, battery:88, camera:70, value:94, design:90},
  {id:2, category:"laptop", name:"CodeMate Air 15", price:47999, rating:4.4, emoji:"💻", specs:"Core i5 · 16GB · 512GB SSD", performance:86, battery:91, camera:68, value:96, design:87},
  {id:3, category:"laptop", name:"TitanBook X", price:69999, rating:4.7, emoji:"💻", specs:"Core i7 · 16GB · 1TB SSD", performance:98, battery:84, camera:74, value:86, design:92},
  {id:4, category:"laptop", name:"StudyPro 14", price:38999, rating:4.2, emoji:"💻", specs:"Ryzen 5 · 8GB · 512GB SSD", performance:78, battery:89, camera:65, value:98, design:82},
  {id:5, category:"phone", name:"PixelMax 8", price:42999, rating:4.6, emoji:"📱", specs:"50MP Camera · 5000mAh · 120Hz", performance:91, battery:92, camera:98, value:88, design:94},
  {id:6, category:"phone", name:"Galaxy Nova A", price:24999, rating:4.4, emoji:"📱", specs:"108MP Camera · 6000mAh · AMOLED", performance:83, battery:98, camera:95, value:97, design:90},
  {id:7, category:"phone", name:"SpeedOne GT", price:29999, rating:4.5, emoji:"📱", specs:"Dimensity · 12GB · 120Hz", performance:97, battery:90, camera:82, value:94, design:88},
  {id:8, category:"phone", name:"LiteView S", price:17999, rating:4.2, emoji:"📱", specs:"50MP Camera · 5000mAh · AMOLED", performance:78, battery:93, camera:86, value:99, design:84},
  {id:9, category:"headphones", name:"Sonic Pro ANC", price:8999, rating:4.6, emoji:"🎧", specs:"ANC · 40h battery · Bluetooth 5.3", performance:92, battery:95, camera:40, value:90, design:94},
  {id:10, category:"headphones", name:"BeatFlow 2", price:5999, rating:4.4, emoji:"🎧", specs:"ANC · 35h battery · Low latency", performance:88, battery:91, camera:35, value:97, design:89},
  {id:11, category:"headphones", name:"BassLite", price:2999, rating:4.1, emoji:"🎧", specs:"20h battery · Deep bass", performance:74, battery:78, camera:30, value:99, design:80},
  {id:12, category:"watch", name:"FitTrack Ultra", price:12999, rating:4.5, emoji:"⌚", specs:"AMOLED · GPS · 10-day battery", performance:89, battery:98, camera:45, value:91, design:95},
  {id:13, category:"watch", name:"Active S2", price:7999, rating:4.3, emoji:"⌚", specs:"AMOLED · GPS · 7-day battery", performance:84, battery:92, camera:40, value:96, design:90},
  {id:14, category:"watch", name:"DailyFit", price:4999, rating:4.1, emoji:"⌚", specs:"1.8in display · 5-day battery", performance:72, battery:86, camera:30, value:99, design:85}
];

const category = document.getElementById("category");
const need = document.getElementById("need");
const budget = document.getElementById("budget");
const budgetValue = document.getElementById("budgetValue");
const results = document.getElementById("results");
const emptyState = document.getElementById("emptyState");
const productGrid = document.getElementById("productGrid");

const money = n => "₹" + n.toLocaleString("en-IN");

budget.addEventListener("input", () => budgetValue.textContent = money(Number(budget.value)));

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => chip.classList.toggle("active"));
});

function selectedPriorities() {
  return [...document.querySelectorAll(".chip.active")].map(x => x.dataset.priority);
}

function scoreProduct(p, priorities, maxBudget, text) {
  const budgetScore = p.price <= maxBudget ? 100 : Math.max(0, 100 - ((p.price - maxBudget) / maxBudget) * 120);
  const ratingScore = p.rating * 20;
  const priorityScore = priorities.length
    ? priorities.reduce((sum, key) => sum + p[key], 0) / priorities.length
    : (p.value + p.performance) / 2;

  const keywords = text.toLowerCase();
  let contextBonus = 0;
  if (keywords.includes("coding") || keywords.includes("program") || keywords.includes("development")) contextBonus += p.performance * .08;
  if (keywords.includes("camera") || keywords.includes("photo")) contextBonus += p.camera * .08;
  if (keywords.includes("battery") || keywords.includes("travel")) contextBonus += p.battery * .08;
  if (keywords.includes("cheap") || keywords.includes("student") || keywords.includes("budget")) contextBonus += p.value * .08;

  return Math.round(Math.min(99, budgetScore*.34 + ratingScore*.18 + priorityScore*.40 + contextBonus));
}

function getReason(p, priorities) {
  const best = priorities.length ? priorities.reduce((a,b) => p[a] > p[b] ? a : b) : "value";
  const labels = {performance:"strong performance", camera:"camera quality", battery:"long battery life", value:"value for money", design:"premium design"};
  return `Strong ${labels[best] || "overall balance"} and a ${p.rating}★ rating.`;
}

document.getElementById("recommendBtn").addEventListener("click", () => {
  const selectedCategory = category.value;
  const maxBudget = Number(budget.value);
  const text = need.value.trim();
  const priorities = selectedPriorities();

  let matches = products
    .filter(p => p.category === selectedCategory)
    .map(p => ({...p, score: scoreProduct(p, priorities, maxBudget, text)}))
    .sort((a,b) => b.score - a.score);

  if (!matches.length) return;

  emptyState.classList.add("hidden");
  results.classList.remove("hidden");

  results.innerHTML = `
    <div class="result-header">
      <div><h3>Top AI Matches</h3><span>Personalized for your requirements</span></div>
      <span>${matches.length} products analyzed</span>
    </div>
    ${matches.slice(0,3).map(p => `
      <div class="rec-card">
        <div class="rec-img">${p.emoji}</div>
        <div>
          <h4>${p.name}</h4>
          <p>${p.specs}</p>
          <p class="price">${money(p.price)} · ${p.rating} ⭐</p>
          <p>✓ ${getReason(p, priorities)}</p>
        </div>
        <div class="score">${p.score}%<small>match</small></div>
      </div>
    `).join("")}
  `;
  document.getElementById("resultPanel").scrollIntoView({behavior:"smooth", block:"center"});
});

function renderProducts(filter = "") {
  const q = filter.toLowerCase();
  const visible = products.filter(p => `${p.name} ${p.category} ${p.specs}`.toLowerCase().includes(q));
  productGrid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-art">${p.emoji}</div>
      <h3>${p.name}</h3>
      <p>${p.specs}</p>
      <div class="product-bottom">
        <span class="product-price">${money(p.price)}</span>
        <span class="rating">★ ${p.rating}</span>
      </div>
    </article>
  `).join("");
}
renderProducts();

document.getElementById("search").addEventListener("input", e => renderProducts(e.target.value));

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.getElementById("themeBtn").textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});
