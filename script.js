const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const searchOpen = document.getElementById("searchOpen");
const searchPanel = document.getElementById("searchPanel");
const siteSearch = document.getElementById("siteSearch");
const heroSearch = document.getElementById("heroSearch");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");

let cart = 0;

menuToggle?.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

searchOpen?.addEventListener("click", () => {
  searchPanel.classList.toggle("open");
  if (searchPanel.classList.contains("open")) siteSearch.focus();
});

function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function searchBooks(value){
  const query = value.trim().toLowerCase();
  if(!query){
    showToast("অনুগ্রহ করে একটি বই বা বিষয় লিখুন।");
    return;
  }
  const cards = [...document.querySelectorAll(".book-card")];
  const matches = cards.filter(card => card.dataset.title.toLowerCase().includes(query));
  cards.forEach(card => card.style.display = matches.length === 0 || matches.includes(card) ? "grid" : "none");
  document.getElementById("books").scrollIntoView({behavior:"smooth", block:"start"});
  showToast(matches.length ? `${matches.length}টি বই পাওয়া গেছে।` : "কোনো বই পাওয়া যায়নি।");
}

document.getElementById("searchBtn")?.addEventListener("click", () => searchBooks(siteSearch.value));
siteSearch?.addEventListener("keydown", e => { if(e.key === "Enter") searchBooks(siteSearch.value); });
document.getElementById("heroSearchBtn")?.addEventListener("click", () => searchBooks(heroSearch.value));
heroSearch?.addEventListener("keydown", e => { if(e.key === "Enter") searchBooks(heroSearch.value); });

document.querySelectorAll(".buy-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    cart++;
    cartCount.textContent = cart;
    showToast(`"${btn.dataset.book}" কার্টে যোগ হয়েছে।`);
  });
});

document.getElementById("cartBtn")?.addEventListener("click", () => {
  showToast(cart ? `আপনার কার্টে ${cart}টি বই আছে।` : "আপনার কার্ট খালি।");
});

document.querySelectorAll("nav a").forEach(a => {
  a.addEventListener("click", () => mainNav.classList.remove("open"));
});
