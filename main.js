
const firebaseConfig = {
      apiKey: XXXXXXXXXXXXX,
      authDomain: XXXXXXXXXXXXX,
      databaseURL: XXXXXXXXXXXXX,
      projectId: XXXXXXXXXXXXX,
      storageBucket: XXXXXXXXXXXXX,
      messagingSenderId: XXXXXXXXXXXXX,
      appId: XXXXXXXXXXXXX,
      measurementId: XXXXXXXXXXXXX,
    };

// Firebase SDKを読み込む
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from
  "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

// Firebaseを初期化
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


/* =====================================
   2. レストランデータ
   ===================================== */

const restaurants = [
  { id: 1, name: "Chin Chin Eating Place", area: "SMU周辺", category: "chicken", description: "ローカルに親しまれるチキンライス。", lat: 1.298, lng: 103.850 },
  { id: 2, name: "Chatter Box", area: "Orchard", category: "chicken", description: "チキンライスの有名店。", lat: 1.304, lng: 103.832 },
  { id: 3, name: "Tony Cafe", area: "SMU周辺", category: "rice", description: "ローカルな雰囲気の食堂。", lat: 1.296, lng: 103.849 },
  { id: 4, name: "Bras Basah Complex", area: "Bras Basah", category: "rice", description: "いろいろなローカルフードを楽しめる。", lat: 1.296, lng: 103.853 },
  { id: 5, name: "Thai Gold Food", area: "SMU周辺", category: "thai", description: "気軽に楽しめるタイ料理。", lat: 1.297, lng: 103.851 },
  { id: 6, name: "The Siam Thai Kitchen", area: "Parklane", category: "thai", description: "タイの味を楽しめる一軒。", lat: 1.298, lng: 103.852 },
  { id: 7, name: "A9", area: "SMU周辺", category: "noodle", description: "ローカルな麺料理。", lat: 1.299, lng: 103.850 },
  { id: 8, name: "800 Bowls", area: "SMU周辺", category: "noodle", description: "気軽に立ち寄れる麺料理店。", lat: 1.300, lng: 103.851 },
  { id: 9, name: "Janggut Laksa", area: "Roxy Square / Katong", category: "noodle", description: "カトンエリアのラクサ。", lat: 1.303, lng: 103.905 },
  { id: 10, name: "1983", area: "SMU周辺", category: "noodle", description: "ローカルフードを楽しめる。", lat: 1.298, lng: 103.849 },
  { id: 11, name: "3Meals a Day", area: "SMU周辺", category: "rice", description: "ソルテッドエッグ料理が楽しめる。", lat: 1.297, lng: 103.850 },
  { id: 12, name: "Ng Kuan Chilli Pan Mee", area: "SMU周辺", category: "noodle", description: "チリパンミーの専門店。", lat: 1.299, lng: 103.852 },
  { id: 13, name: "Song Fa Bak Kut Teh", area: "複数店舗", category: "other", description: "シンガポール名物バクテー。", lat: 1.289, lng: 103.848 },
  { id: 14, name: "Ponggol Nasi Lemak", area: "SMU周辺", category: "rice", description: "ナシレマの人気店。", lat: 1.300, lng: 103.850 },
  { id: 15, name: "The Long Weekend Pizza", area: "Katong", category: "other", description: "カトンエリアのピザ。", lat: 1.305, lng: 103.904 },
  { id: 16, name: "Hillman Restaurant", area: "Little India", category: "chinese", description: "ペーパーチキンで知られる中華料理店。", lat: 1.309, lng: 103.858 },
  { id: 17, name: "Beach Road Prawn Noodle", area: "Beach Road", category: "noodle", description: "エビの旨味が楽しめる麺料理。", lat: 1.302, lng: 103.864 },
  { id: 18, name: "南北名厨", area: "Bugis", category: "chinese", description: "中華料理を楽しめる一軒。", lat: 1.300, lng: 103.856 },
  { id: 19, name: "Zhang Ji Shanghai La Mian Xiao Long Bao", area: "Alexandra", category: "chinese", description: "小籠包や上海麺料理。", lat: 1.287, lng: 103.805 },
  { id: 20, name: "なんじゃもんじゃ", area: "River Valley", category: "japanese", description: "日本の味が恋しくなったときに。", lat: 1.294, lng: 103.836 },
  { id: 21, name: "Umai Artisanal Udon Bar", area: "Beach Road", category: "japanese", description: "こだわりのうどん。", lat: 1.302, lng: 103.861 },
  { id: 22, name: "Ma Maison", area: "Bugis", category: "japanese", description: "洋食スタイルの日本食。", lat: 1.300, lng: 103.855 },
  { id: 23, name: "Brother's Ramen", area: "Tanjong Pagar", category: "japanese", description: "ラーメンを楽しめる一軒。", lat: 1.276, lng: 103.844 },
  { id: 24, name: "一家人", area: "SMU周辺", category: "sweets", description: "甘いものを楽しめるお店。", lat: 1.298, lng: 103.850 },
  { id: 25, name: "Triplets", area: "SMU周辺", category: "sweets", description: "食後に立ち寄りたいスイーツ店。", lat: 1.299, lng: 103.851 },
  { id: 26, name: "YY Kafei Dian", area: "Beach Road", category: "sweets", description: "ローカルなカフェでひと休み。", lat: 1.302, lng: 103.862 }
];


/* =====================================
   3. LOCAL STORAGE
   ===================================== */

const STORAGE_KEY = "singaporeInfantryData";

let currentCategory = "all";
let selectedRestaurantId = null;

function loadData() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    return savedData ? JSON.parse(savedData) : {};
  } catch (error) {
    console.error("保存データの読み込みに失敗しました", error);
    return {};
  }
}

let restaurantData = loadData();

function getRestaurantData(id) {
  if (!restaurantData[id]) {
    restaurantData[id] = {
      visited: false,
      favorite: false,
      memo: ""
    };
  }

  return restaurantData[id];
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(restaurantData));
  renderJournal();
  renderMapMarkers();
  renderRestaurantList();
}


/* =====================================
   4. RESTAURANT LIST
   ===================================== */

function renderRestaurantList() {
  const list = document.getElementById("restaurant-list");
  const count = document.getElementById("restaurant-count");

  const filteredRestaurants = restaurants.filter(restaurant => {
    return currentCategory === "all" ||
      restaurant.category === currentCategory;
  });

  count.textContent = filteredRestaurants.length;
  list.innerHTML = "";

  filteredRestaurants.forEach(restaurant => {
    const data = getRestaurantData(restaurant.id);

    const card = document.createElement("div");
    card.className = "restaurant-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const number = document.createElement("span");
    number.className = "card-number";
    number.textContent = `NO. ${String(restaurant.id).padStart(2, "0")}`;

    const status = document.createElement("span");
    status.className = "card-status";
    status.textContent =
      `${data.visited ? "✓ 訪問済み " : ""}${data.favorite ? "★ お気に入り" : ""}`;

    const name = document.createElement("h3");
    name.textContent = restaurant.name;

    const area = document.createElement("p");
    area.className = "area";
    area.textContent = restaurant.area;

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = restaurant.description;

    top.append(number, status);
    card.append(top, name, area, description);

    card.addEventListener("click", () => {
      openRestaurant(restaurant.id);
    });

    list.appendChild(card);
  });

  renderMapMarkers();
}


/* =====================================
   5. SIMPLE MAP
   ===================================== */

function renderMapMarkers() {
  const mapMarkers = document.getElementById("map-markers");
  mapMarkers.innerHTML = "";

  const minLat = 1.27;
  const maxLat = 1.32;
  const minLng = 103.80;
  const maxLng = 103.91;

  restaurants.forEach(restaurant => {
    const visible =
      currentCategory === "all" ||
      restaurant.category === currentCategory;

    if (!visible) return;

    const data = getRestaurantData(restaurant.id);

    const x = ((restaurant.lng - minLng) / (maxLng - minLng)) * 85 + 7;
    const y = ((maxLat - restaurant.lat) / (maxLat - minLat)) * 78 + 8;

    const pin = document.createElement("button");
    pin.className = `map-pin ${data.visited ? "visited" : ""}`;
    pin.textContent = String(restaurant.id).padStart(2, "0");
    pin.style.left = `${x}%`;
    pin.style.top = `${y}%`;
    pin.title = restaurant.name;
    pin.setAttribute("aria-label", restaurant.name);

    pin.addEventListener("click", () => {
      openRestaurant(restaurant.id);
    });

    mapMarkers.appendChild(pin);
  });
}


/* =====================================
   6. RESTAURANT MODAL
   ===================================== */

function openRestaurant(id) {
  selectedRestaurantId = id;

  const restaurant = restaurants.find(item => item.id === id);
  const data = getRestaurantData(id);

  document.getElementById("modal-name").textContent = restaurant.name;
  document.getElementById("modal-area").textContent = restaurant.area;
  document.getElementById("modal-description").textContent = restaurant.description;
  document.getElementById("memo-input").value = data.memo;

  updateModalButtons();

  document.getElementById("restaurant-modal").classList.add("show");
}

function updateModalButtons() {
  const data = getRestaurantData(selectedRestaurantId);

  document.getElementById("visited-button").textContent =
    data.visited ? "✓ 訪問済み（クリックで解除）" : "訪問済みにする";

  document.getElementById("favorite-button").textContent =
    data.favorite ? "★ お気に入り解除" : "☆ お気に入り";
}

function closeModal() {
  document.getElementById("restaurant-modal").classList.remove("show");
}

document.getElementById("visited-button").addEventListener("click", () => {
  const data = getRestaurantData(selectedRestaurantId);
  data.visited = !data.visited;
  saveData();
  updateModalButtons();
});

document.getElementById("favorite-button").addEventListener("click", () => {
  const data = getRestaurantData(selectedRestaurantId);
  data.favorite = !data.favorite;
  saveData();
  updateModalButtons();
});

document.getElementById("save-memo").addEventListener("click", () => {
  const data = getRestaurantData(selectedRestaurantId);
  data.memo = document.getElementById("memo-input").value;

  saveData();
  alert("メモを保存しました！");
});

document.getElementById("close-modal").addEventListener("click", closeModal);

document.getElementById("restaurant-modal").addEventListener("click", event => {
  if (event.target.id === "restaurant-modal") {
    closeModal();
  }
});


/* =====================================
   7. CATEGORY FILTER
   ===================================== */

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    currentCategory = button.dataset.category;

    renderRestaurantList();
  });
});


/* =====================================
   8. TRAVEL JOURNAL
   ===================================== */

function renderJournal() {
  const journalList = document.getElementById("journal-list");

  const visitedRestaurants = restaurants.filter(restaurant => {
    return getRestaurantData(restaurant.id).visited;
  });

  const favoriteRestaurants = restaurants.filter(restaurant => {
    return getRestaurantData(restaurant.id).favorite;
  });

  document.getElementById("visited-count").textContent =
    visitedRestaurants.length;

  document.getElementById("favorite-count").textContent =
    favoriteRestaurants.length;

  journalList.innerHTML = "";

  if (visitedRestaurants.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent =
      "まだ訪問したお店はありません。気になるお店に行ってみよう！";
    journalList.appendChild(emptyMessage);
    return;
  }

  visitedRestaurants.forEach(restaurant => {
    const data = getRestaurantData(restaurant.id);

    const item = document.createElement("div");
    item.className = "journal-item";

    const name = document.createElement("strong");
    name.textContent = restaurant.name;

    const area = document.createElement("small");
    area.textContent = restaurant.area;

    item.append(name, area);

    if (data.memo) {
      const memo = document.createElement("p");
      memo.textContent = data.memo;
      item.appendChild(memo);
    }

    item.addEventListener("click", () => {
      openRestaurant(restaurant.id);
    });

    journalList.appendChild(item);
  });
}


/* =====================================
   9. FIREBASE CONTACT FORM
   ===================================== */

const contactForm = document.getElementById("contact-form");
const contactSubmit = document.getElementById("contact-submit");
const contactStatus = document.getElementById("contact-status");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  // 入力値を取得
  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const category = document.getElementById("contact-category").value;
  const message = document.getElementById("contact-message").value.trim();
  const company = document.getElementById("contact-company").value;

  // 簡易スパム対策
  if (company !== "") {
    contactStatus.textContent = "送信できませんでした。";
    contactStatus.className = "contact-status error";
    return;
  }

  // 入力チェック
  if (!name || !email || !category || !message) {
    contactStatus.textContent = "すべての必須項目を入力してください。";
    contactStatus.className = "contact-status error";
    return;
  }

  if (name.length > 50 || email.length > 254 || message.length > 2000) {
    contactStatus.textContent = "入力文字数が上限を超えています。";
    contactStatus.className = "contact-status error";
    return;
  }

  // 送信中の表示
  contactSubmit.disabled = true;
  contactSubmit.textContent = "送信中...";
  contactStatus.textContent = "";
  contactStatus.className = "contact-status";

  try {
    // Firestoreのcontactsコレクションに保存
    await addDoc(collection(db, "contacts"), {
      name: name,
      email: email,
      category: category,
      message: message,
      createdAt: serverTimestamp()
    });

    // 成功した場合
    contactStatus.textContent =
      "お問い合わせありがとうございます。送信が完了しました！";
    contactStatus.className = "contact-status success";

    contactForm.reset();

  } catch (error) {
    // 失敗した場合
    console.error("お問い合わせの送信に失敗しました:", error);

    contactStatus.textContent =
      "送信に失敗しました。時間をおいて再度お試しください。";
    contactStatus.className = "contact-status error";

  } finally {
    contactSubmit.disabled = false;
    contactSubmit.textContent = "送信する";
  }
});


/* =====================================
   10. INITIAL DISPLAY
   ===================================== */

renderRestaurantList();
renderJournal();
