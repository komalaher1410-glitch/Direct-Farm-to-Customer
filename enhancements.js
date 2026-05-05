STORAGE_KEYS.feedbacks = "farmdirectFeedbacks";
STORAGE_KEYS.customProducts = "farmdirectCustomProducts";

let pendingProfileImage = "";
let pendingProductImage = "";
let feedbackRating = 0;

function getCurrentUserSafe() {
  return typeof getCurrentUser === "function" ? getCurrentUser() : readJSON(STORAGE_KEYS.currentUser, null);
}

function updateProfilePhotoUI(photo, name = "U") {
  const initial = (name || "U").charAt(0).toUpperCase();
  [
    document.getElementById("profileAvatar"),
    document.getElementById("profilePhotoPreview"),
    document.getElementById("profileMenuAvatar"),
  ].forEach((el) => {
    if (!el) return;
    if (photo) {
      el.textContent = "";
      el.style.backgroundImage = `url(${photo})`;
      el.style.backgroundColor = "#d8f3dc";
    } else {
      el.textContent = initial;
      el.style.backgroundImage = "";
      el.style.backgroundColor = "";
    }
  });
}

function updateProductPreview(photo) {
  const preview = document.getElementById("productPhotoPreview");
  if (!preview) return;
  if (photo) {
    preview.textContent = "";
    preview.style.backgroundImage = `url(${photo})`;
    preview.style.backgroundColor = "#d8f3dc";
  } else {
    preview.textContent = "🥬";
    preview.style.backgroundImage = "";
    preview.style.backgroundColor = "";
  }
}

function syncCurrentUser(user) {
  if (!user?.id) return;
  const users = getStoredUsers().map((item) => (item.id === user.id ? { ...item, ...user } : item));
  saveStoredUsers(users);
  writeJSON(STORAGE_KEYS.currentUser, user);
}

function upsertFarmerRecordFromUser(user) {
  if (!user || user.type !== "farmer") return user;
  const farmerId = user.customFarmerId || Number(`9${Date.now().toString().slice(-5)}`);
  const location = user.location || user.village || "Farm Location";
  const [village, districtOrState, stateValue] = location.split(",").map((part) => part.trim());
  const district = stateValue ? districtOrState : (districtByVillage?.[village] || village || "Local District");
  const state = stateValue || districtOrState || "India";
  const farmerRecord = {
    id: farmerId,
    name: user.name || "Farmer",
    phone: user.phone || "+91 00000 00000",
    village: village || location,
    district,
    state,
    locationLabel: `${village || location}, ${district}, ${state}`,
    lat: 20.5937,
    lng: 78.9629,
    crops: user.availableProducts || "Fresh produce",
    since: new Date().getFullYear().toString(),
    rating: 4.8,
    img: user.profileImage || "🧑‍🌾",
    image_url: user.profileImage || farmerImageById[1],
    reviews: 1,
    bio: user.profileBio || "Local farmer selling directly to customers through FarmDirect.",
  };

  const existingIndex = farmers.findIndex((farmer) => farmer.id === farmerId);
  if (existingIndex >= 0) farmers[existingIndex] = { ...farmers[existingIndex], ...farmerRecord };
  else farmers.unshift(farmerRecord);

  if (user.customFarmerId !== farmerId) {
    const updatedUser = { ...user, customFarmerId: farmerId };
    syncCurrentUser(updatedUser);
    return updatedUser;
  }

  return user;
}

function updateProfileMenu(user) {
  const safeUser = user || {};
  const role = safeUser.type || "customer";
  const greeting = document.getElementById("userGreeting");
  const roleMini = document.getElementById("profileRoleMini");
  const menuName = document.getElementById("profileMenuName");
  const menuRole = document.getElementById("profileMenuRole");
  const email = document.getElementById("profileEmail");
  const location = document.getElementById("profileLocationValue");
  const productsValue = document.getElementById("profileProductsValue");
  const feedbackBtn = document.getElementById("feedbackBtn");
  const uploadProductBtn = document.getElementById("uploadProductBtn");
  const myProductsBtn = document.getElementById("myProductsBtn");
  const viewProfileBtn = document.getElementById("viewProfileBtn");

  if (greeting) greeting.textContent = safeUser.name || "User";
  if (roleMini) roleMini.textContent = role;
  if (menuName) menuName.textContent = safeUser.name || "User";
  if (menuRole) menuRole.textContent = role.charAt(0).toUpperCase() + role.slice(1);
  if (email) email.textContent = safeUser.email || "Not added";
  if (location) location.textContent = safeUser.location || safeUser.village || "Not added";
  if (productsValue) productsValue.textContent = safeUser.availableProducts || "Not added";
  if (feedbackBtn) feedbackBtn.style.display = role === "customer" ? "block" : "none";
  if (uploadProductBtn) uploadProductBtn.style.display = role === "farmer" ? "block" : "none";
  if (myProductsBtn) myProductsBtn.style.display = role === "farmer" ? "block" : "none";
  if (viewProfileBtn) viewProfileBtn.textContent = role === "farmer" ? "View Profile" : "View Details";

  updateProfilePhotoUI(safeUser.profileImage, safeUser.name || "U");
}

function showUserUI(user) {
  updateProfileMenu(user);
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.style.display = "none";
  updateAuthNav(true);
}

function clearUserUI() {
  const greeting = document.getElementById("userGreeting");
  const roleMini = document.getElementById("profileRoleMini");
  if (greeting) greeting.textContent = "";
  if (roleMini) roleMini.textContent = "";
  updateProfilePhotoUI("", "U");
  updateAuthNav(false);
  closeProfileMenu();
}

function restoreSession() {
  const isLoggedIn = localStorage.getItem(STORAGE_KEYS.isLoggedIn);
  const currentUser = readJSON(STORAGE_KEYS.currentUser, null);
  if (isLoggedIn && currentUser) {
    const syncedUser = upsertFarmerRecordFromUser(currentUser);
    showUserUI(syncedUser);
  } else {
    updateAuthNav(false);
  }
}

function openProfileEditor() {
  const user = getCurrentUserSafe();
  if (!user) return;
  pendingProfileImage = user.profileImage || "";
  document.getElementById("profileNameInput").value = user.name || "";
  document.getElementById("profileLocationInput").value = user.location || user.village || "";
  document.getElementById("profileProductsInput").value = user.availableProducts || "";
  document.getElementById("profileBioInput").value = user.profileBio || "";
  updateProfilePhotoUI(pendingProfileImage, user.name || "U");
  document.getElementById("profileEditorOverlay").style.display = "flex";
  closeProfileMenu();
}

function openViewProfile() {
  const user = getCurrentUserSafe();
  if (!user) return;
  closeProfileMenu();
  if (user.type === "farmer") {
    const syncedUser = upsertFarmerRecordFromUser(user);
    if (syncedUser.customFarmerId) {
      showFarmerProfile(syncedUser.customFarmerId);
      return;
    }
  }
  openProfileEditor();
}

function openMyProducts() {
  const user = getCurrentUserSafe();
  if (!user || user.type !== "farmer") return;
  const syncedUser = upsertFarmerRecordFromUser(user);
  closeProfileMenu();
  showPage("products");
  activeFarmerFilter = String(syncedUser.customFarmerId);
  renderFarmerFilter();
  renderProducts();
}

function closeProfileEditor() {
  document.getElementById("profileEditorOverlay").style.display = "none";
}

function handleProfileImageChange(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    pendingProfileImage = reader.result;
    updateProfilePhotoUI(pendingProfileImage, document.getElementById("profileNameInput").value || "U");
  };
  reader.readAsDataURL(file);
}

function saveProfileDetails() {
  const user = getCurrentUserSafe();
  if (!user) return;
  let updatedUser = {
    ...user,
    name: document.getElementById("profileNameInput").value.trim() || user.name,
    location: document.getElementById("profileLocationInput").value.trim(),
    availableProducts: document.getElementById("profileProductsInput").value.trim(),
    profileBio: document.getElementById("profileBioInput").value.trim(),
    profileImage: pendingProfileImage || user.profileImage || "",
  };

  if (updatedUser.type === "farmer") updatedUser = upsertFarmerRecordFromUser(updatedUser);
  syncCurrentUser(updatedUser);
  showUserUI(updatedUser);
  if (updatedUser.type === "farmer") {
    renderFarmersPage();
    renderHomeFarmers();
    if (updatedUser.customFarmerId && currentPage === "farmer") showFarmerProfile(updatedUser.customFarmerId);
  }
  closeProfileEditor();
  showToast("Profile saved successfully");
}

function setFeedbackRating(rating) {
  feedbackRating = rating;
  document.querySelectorAll(".feedback-star").forEach((btn, idx) => btn.classList.toggle("on", idx < rating));
}

function renderFeedbackHistory() {
  const user = getCurrentUserSafe();
  const history = document.getElementById("feedbackHistory");
  if (!history || !user) return;
  const feedbacks = readJSON(STORAGE_KEYS.feedbacks, []).filter((item) => item.userId === user.id).slice(-3).reverse();
  if (!feedbacks.length) {
    history.innerHTML = `<div class="feedback-meta">No feedback submitted yet</div>`;
    return;
  }
  history.innerHTML = feedbacks.map((item) => `
    <div class="feedback-entry">
      <div class="feedback-meta">${"★".repeat(item.rating)} · ${new Date(item.createdAt).toLocaleDateString("en-IN")}</div>
      <div>${item.text}</div>
    </div>
  `).join("");
}

function openFeedbackModal() {
  const user = getCurrentUserSafe();
  if (!user) return;
  if (user.type !== "customer") {
    showToast("Only customers can submit feedback");
    closeProfileMenu();
    return;
  }
  feedbackRating = 0;
  document.getElementById("feedbackText").value = "";
  setFeedbackRating(0);
  renderFeedbackHistory();
  document.getElementById("feedbackOverlay").style.display = "flex";
  closeProfileMenu();
}

function closeFeedbackModal() {
  document.getElementById("feedbackOverlay").style.display = "none";
}

function saveFeedback() {
  const user = getCurrentUserSafe();
  if (!user || user.type !== "customer") {
    showToast("Only customers can submit feedback");
    return;
  }
  const text = document.getElementById("feedbackText").value.trim();
  if (!feedbackRating) {
    showToast("Please select a rating");
    return;
  }
  if (!text) {
    showToast("Please write feedback");
    return;
  }
  const feedbacks = readJSON(STORAGE_KEYS.feedbacks, []);
  feedbacks.push({ userId: user.id, rating: feedbackRating, text, createdAt: new Date().toISOString() });
  writeJSON(STORAGE_KEYS.feedbacks, feedbacks);
  renderFeedbackHistory();
  document.getElementById("feedbackText").value = "";
  setFeedbackRating(0);
  showToast("Feedback submitted");
}

function openProductUploader() {
  const user = getCurrentUserSafe();
  if (!user || user.type !== "farmer") {
    showToast("Only farmers can upload products");
    return;
  }
  pendingProductImage = "";
  document.getElementById("productNameInput").value = "";
  document.getElementById("productCategoryInput").value = "Vegetables";
  document.getElementById("productPriceInput").value = "";
  document.getElementById("productUnitInput").value = "kg";
  document.getElementById("productDeliveryInput").value = "";
  document.getElementById("productLocationInput").value = user.location || user.village || "";
  document.getElementById("productDescInput").value = "";
  updateProductPreview("");
  document.getElementById("productUploaderOverlay").style.display = "flex";
  closeProfileMenu();
}

function closeProductUploader() {
  document.getElementById("productUploaderOverlay").style.display = "none";
}

function handleProductImageChange(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    pendingProductImage = reader.result;
    updateProductPreview(pendingProductImage);
  };
  reader.readAsDataURL(file);
}

function loadCustomProducts() {
  const customProducts = readJSON(STORAGE_KEYS.customProducts, []);
  customProducts.forEach((item) => {
    if (!products.some((product) => product.id === item.id)) products.push(item);
  });
}

function saveFarmerProduct() {
  let user = getCurrentUserSafe();
  if (!user || user.type !== "farmer") {
    showToast("Only farmers can upload products");
    return;
  }
  user = upsertFarmerRecordFromUser(user);

  const name = document.getElementById("productNameInput").value.trim();
  const category = document.getElementById("productCategoryInput").value.trim() || "Vegetables";
  const price = Number(document.getElementById("productPriceInput").value);
  const unit = document.getElementById("productUnitInput").value.trim() || "kg";
  const deliveryCharges = Number(document.getElementById("productDeliveryInput").value || 0);
  const location = document.getElementById("productLocationInput").value.trim() || user.location || user.village || "Farm Location";
  const desc = document.getElementById("productDescInput").value.trim() || "Fresh produce uploaded by the farmer.";

  if (!name || !price || !pendingProductImage) {
    showToast("Please add product name, price, and photo");
    return;
  }

  const customProducts = readJSON(STORAGE_KEYS.customProducts, []);
  const id = Number(`8${Date.now().toString().slice(-5)}`);
  const product = {
    id,
    name,
    nameHi: name,
    price,
    unit,
    price_per_kg: price,
    quantity: 50,
    farmerId: user.customFarmerId,
    farmer_id: user.customFarmerId,
    farmer: user.name,
    location,
    district: farmers.find((farmer) => farmer.id === user.customFarmerId)?.district || location,
    state: farmers.find((farmer) => farmer.id === user.customFarmerId)?.state || "India",
    category,
    emoji: "🥬",
    stock: 50,
    badge: "Farm Fresh",
    desc: `${desc} Delivery charge: ₹${deliveryCharges}.`,
    deliveryCharges,
    imageData: pendingProductImage,
    image_url: pendingProductImage,
    nutrition: { calories: 0, carbs: "0g", protein: "0g", fiber: "0g", vitC: "0mg" },
    tags: ["Farmer Uploaded", location],
    reviews: [],
  };

  customProducts.push(product);
  writeJSON(STORAGE_KEYS.customProducts, customProducts);
  if (!products.some((item) => item.id === product.id)) products.unshift(product);

  const currentProducts = (user.availableProducts || "").split(",").map((item) => item.trim()).filter(Boolean);
  if (!currentProducts.includes(name)) currentProducts.push(name);
  const updatedUser = { ...user, availableProducts: currentProducts.join(", "), location };
  syncCurrentUser(updatedUser);
  upsertFarmerRecordFromUser(updatedUser);
  showUserUI(updatedUser);

  closeProductUploader();
  renderProducts();
  renderFeaturedGrid();
  renderHomeFarmers();
  renderFarmersPage();
  if (currentPage === "farmer" && updatedUser.customFarmerId) showFarmerProfile(updatedUser.customFarmerId);
  showToast("Product uploaded successfully");
}

function productImageHTML(product) {
  if (product.imageData) {
    return `<img src="${product.imageData}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover" loading="lazy" onerror="this.onerror=null;this.src='${product.image_fallback_url || product.image_url || ""}'" />`;
  }
  return product.emoji;
}

function productCardHTML(p) {
  const avgRating = p.reviews?.length ? p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length : null;
  const wishlisted = inWishlist(p.id);
  const cartAdded = inCart(p.id);
  const farmer = farmers.find((f) => f.id === p.farmerId);
  return `
    <div class="prd-card">
      ${badgeHTML(p.badge)}
      <div class="prd-img-wrap" onclick="openModal(${p.id})">
        <div class="prd-img">${productImageHTML(p)}</div>
        <div class="prd-overlay">View details</div>
        <button class="prd-wish${wishlisted ? " on" : ""}" onclick="event.stopPropagation();toggleWishlist(${p.id})">
          <svg viewBox="0 0 24 24" fill="${wishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" width="17" height="17" style="color:${wishlisted ? "#e74c3c" : "currentColor"}"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
      <div class="prd-body">
        <div class="prd-name" onclick="openModal(${p.id})">${p.name}</div>
        <div class="prd-hi">${p.nameHi} · ${p.category}</div>
        ${avgRating ? `<div class="prd-stars">${starsHTML(avgRating, 11)}<span>(${p.reviews.length})</span></div>` : ""}
        <div class="prd-fm">📍 ${p.farmer} · ${p.location}</div>
        ${farmer?.phone ? `<div class="prd-phone"><span>📞</span> <a href="tel:${farmer.phone}" onclick="event.stopPropagation()">${farmer.phone}</a></div>` : ""}
        <div class="prd-pr-row"><div class="prd-pr">₹${p.price} <span class="prd-un">/${p.unit}</span></div></div>
        ${cartAdded
          ? `<div class="card-btns"><div class="added-btn" style="flex:1">✓ In Cart</div><button class="buy-now-btn" onclick="buyNow(${p.id})">Buy Now</button></div>`
          : `<div class="card-btns"><button class="add-btn" onclick="addToCart(${p.id});showToast('${p.name} added!')">+ Add to Cart</button><button class="buy-now-btn" onclick="buyNow(${p.id})">Buy Now</button></div>`}
      </div>
    </div>
  `;
}

function renderModal(product) {
  if (typeof product === "number") product = products.find((p) => p.id === product);
  const farmer = farmers.find((f) => f.id === product.farmerId);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const stockPct = Math.min(100, (product.stock / 300) * 100);
  const wishlisted = inWishlist(product.id);
  const avgRating = product.reviews?.length ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length : null;
  const cartAdded = inCart(product.id);

  document.getElementById("modalContent").innerHTML = `
    <button class="m-close" onclick="closeModal()">✕</button>
    <div class="m-hero" style="${product.imageData ? `padding:0;overflow:hidden` : ""}">
      ${product.imageData
        ? `<img src="${product.imageData}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;min-height:220px" onerror="this.onerror=null;this.src='${product.image_fallback_url || product.image_url || ""}'" />`
        : `<span class="m-em">${product.emoji}</span>`}
      <div class="m-tags">${product.tags.map((t) => `<span class="m-tag">${t}</span>`).join("")}</div>
    </div>
    <div class="m-body">
      <div class="m-hdr">
        <div>
          <h2 class="m-title">${product.name}</h2>
          <div class="m-hi">${product.nameHi} · ${product.category}</div>
        </div>
        <div style="display:flex;gap:7px">
          <button class="m-wbtn${wishlisted ? " on" : ""}" onclick="toggleWishlist(${product.id})" id="modalWishBtn">
            <svg viewBox="0 0 24 24" fill="${wishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" width="17" height="17" style="color:${wishlisted ? "#e74c3c" : "currentColor"}"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <button class="m-sbtn" onclick="showToast('Link copied!')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          </button>
        </div>
      </div>
      <div class="m-pr-row"><span class="m-pr">₹${product.price}</span><span class="m-un">per ${product.unit}</span></div>
      ${product.deliveryCharges ? `<div style="font-size:.82rem;color:var(--bl);margin-top:6px">Delivery charge: ₹${product.deliveryCharges}</div>` : ""}
      ${avgRating ? `<div class="m-rating">${starsHTML(avgRating, 14)} <span>(${product.reviews.length} reviews)</span></div>` : ""}
      <p class="m-desc">${product.desc}</p>
      <div class="m-stock"><div class="m-stockbar"><span style="width:${stockPct}%"></span></div><div class="m-stocktx">${product.stock} ${product.unit} available</div></div>
      <div class="m-qty"><span class="m-qt-lb">Quantity</span><div class="m-qc"><button class="m-qb" onclick="changeModalQty(-1)">−</button><span id="modalQtyDisplay">${modalQty}</span><button class="m-qb" onclick="changeModalQty(1)">+</button></div></div>
      <div class="modal-action-btns">
        <button class="m-add${cartAdded ? " added" : ""}" id="modalAddBtn" onclick="modalAddToCart(${product.id})">${cartAdded ? "✓ Added to Cart" : `🛒 Add to Cart — ₹${product.price * modalQty}`}</button>
        <button class="m-buy-now" onclick="modalBuyNow(${product.id})">Buy Now</button>
      </div>
      ${farmer ? `
        <div class="m-farm" onclick="closeModal();showFarmerProfile(${farmer.id})">
          <div class="m-farm-av">${farmerAvatarHTML(farmer)}</div>
          <div class="m-farm-info">
            <div class="m-farm-nm">${farmer.name}</div>
            <div class="m-farm-lc">📍 ${farmer.village}, ${farmer.state}</div>
            <div class="m-farm-phone">📞 <a href="tel:${farmer.phone}" onclick="event.stopPropagation()" style="color:var(--gm);font-weight:600">${farmer.phone}</a></div>
          </div>
          <div class="m-farm-rt">⭐ ${farmer.rating} <span style="font-weight:400;color:var(--bl);font-size:.76rem">(${farmer.reviews})</span></div>
        </div>` : ""}
      <div class="m-nut"><div class="m-sec-hd">Nutrition (per 100g)</div><div class="nut-grid">${Object.entries(product.nutrition).map(([k,v])=>`<div class="nut"><span>${k}</span><b>${v}</b></div>`).join("")}</div></div>
      ${product.reviews?.length ? `<div class="m-revs"><div class="m-sec-hd">Customer Reviews</div>${product.reviews.map(r=>`<div class="rev"><div class="rev-top"><b>${r.user}</b><span>${starsHTML(r.rating,12)}</span></div><p>${r.text}</p></div>`).join("")}</div>` : ""}
      ${related.length ? `<div class="m-rel"><div class="m-sec-hd">Related Products</div><div class="m-rel-grid">${related.map((p)=>`<div class="m-rel-item" onclick="openModal(${p.id})"><div class="m-rel-em">${p.imageData ? `<img src="${p.imageData}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;border-radius:12px" onerror="this.onerror=null;this.src='${p.image_fallback_url || p.image_url || ""}'" />` : p.emoji}</div><div>${p.name}</div><span>₹${p.price}/${p.unit}</span></div>`).join("")}</div></div>` : ""}
    </div>
  `;
}

function handleAuxOverlayClick(event, overlayId) {
  if (event.target.id === overlayId) document.getElementById(overlayId).style.display = "none";
}

function renderCheckoutPage() {
  const el = document.getElementById("checkoutContent");
  if (!el) return;
  const user = requireLoginForCheckout("Please login to access checkout");
  if (!user) return;

  const subtotal = cartTotal();
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryFee;

  el.innerHTML = `
    <div class="ck-pg">
      <div style="max-width:920px;margin:0 auto">
        <button class="bk-btn" style="background:var(--gp);color:var(--gd);margin-bottom:18px" onclick="showPage('cart')">← Back to Cart</button>
        <div class="ck-inner">
          <div class="ck-card">
            <div class="ck-ct">Delivery Details</div>
            <div class="ck-login-note">Signed in as ${user.name} (${user.type || "customer"})</div>
            <div class="fg"><label class="fl">Full Name</label><input class="fi" type="text" id="ck-name" placeholder="Full Name" value="${user.name || ""}" /></div>
            <div class="fg"><label class="fl">Phone Number</label><input class="fi" type="tel" id="ck-phone" placeholder="Phone Number" value="${user.phone || ""}" /></div>
            <div class="fg"><label class="fl">Email</label><input class="fi" type="email" id="ck-email" placeholder="your@email.com" value="${user.email || ""}" /></div>
            <div class="fg"><label class="fl">Delivery Address</label><input class="fi" type="text" id="ck-address" placeholder="Delivery Address" /></div>
            <div class="fg"><label class="fl">City</label><input class="fi" type="text" id="ck-city" placeholder="City" value="${user.location || user.village || ""}" /></div>
            <div class="fg"><label class="fl">Pincode</label><input class="fi" type="text" id="ck-pincode" placeholder="Pincode" /></div>
          </div>
          <div class="ck-card">
            <div class="ck-ct">Order Summary</div>
            ${cart.map((item) => `<div class="os-row"><span>${item.emoji} ${item.name} x${item.qty}</span><span style="font-weight:600">₹${item.price * item.qty}</span></div>`).join("")}
            <div class="os-row"><span style="color:var(--bl)">Delivery</span><span style="font-weight:600;color:${deliveryFee === 0 ? "var(--g)" : "var(--br)"}">${deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span></div>
            <div class="os-row"><span style="color:var(--bl)">Payment</span><span style="font-weight:600" id="paymentSummaryLabel">Choose below</span></div>
            <div class="os-tot"><span>Total</span><span class="os-pr">₹${total}</span></div>
            <div style="margin-top:8px;font-size:.74rem;color:var(--bl);background:var(--gp);padding:9px 12px;border-radius:8px">🚚 ${deliveryFee === 0 ? "Free delivery unlocked! ✅" : `Add ₹${499 - subtotal} more for free delivery`}</div>
            <div class="ck-ct" style="margin-top:18px">Payment Method</div>
            <div class="pm-wrap">
              <label class="pm-option">
                <div><input type="radio" name="paymentMethod" id="payment-online" value="Online Payment" onchange="updatePaymentSelection()" /> <span class="pm-title">Online Payment</span></div>
                <div class="pm-sub">Pay using UPI, QR scan, or card before placing the order.</div>
              </label>
              <label class="pm-option">
                <div><input type="radio" name="paymentMethod" id="payment-cod" value="Cash on Delivery" onchange="updatePaymentSelection()" /> <span class="pm-title">Cash on Delivery</span></div>
                <div class="pm-sub">Pay in cash when the order reaches your doorstep.</div>
              </label>
            </div>
            <div class="online-pay-box" id="onlinePaymentBox">
              <div class="online-pay-grid">
                <div>
                  <div class="online-pay-methods">
                    <label class="online-pay-option">
                      <div><input type="radio" name="onlineMethod" value="UPI App" /> UPI App</div>
                      <div class="pm-sub">Pay instantly with PhonePe, GPay, Paytm, or BHIM.</div>
                    </label>
                    <label class="online-pay-option">
                      <div><input type="radio" name="onlineMethod" value="Scan QR" /> Scan QR</div>
                      <div class="pm-sub">Open any UPI app and scan the QR code shown here.</div>
                    </label>
                    <label class="online-pay-option">
                      <div><input type="radio" name="onlineMethod" value="Card / Netbanking" /> Card / Netbanking</div>
                      <div class="pm-sub">Demo payment option for cards and net banking.</div>
                    </label>
                  </div>
                  <div class="upi-id-box">
                    <div style="font-weight:700;margin-bottom:4px">UPI ID</div>
                    <div>farmdirect@upi</div>
                  </div>
                </div>
                <div class="qr-card">
                  <div class="qr-demo"></div>
                  <div style="font-weight:700;color:var(--gd);margin-bottom:4px">Scan to Pay</div>
                  <div class="qr-note">Use any UPI scanner to pay ₹${total} to FarmDirect.</div>
                </div>
              </div>
            </div>
            <button class="ck-btn" style="margin-top:16px" id="placeOrderBtn" onclick="placeOrder()">✓ Place Order</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function updatePaymentSelection() {
  const selected = document.querySelector('input[name="paymentMethod"]:checked');
  const paymentLabel = document.getElementById("paymentSummaryLabel");
  const placeOrderBtn = document.getElementById("placeOrderBtn");
  const onlineBox = document.getElementById("onlinePaymentBox");
  const method = selected ? selected.value : "Choose below";
  if (paymentLabel) paymentLabel.textContent = method;
  if (onlineBox) onlineBox.style.display = selected?.value === "Online Payment" ? "block" : "none";
  if (placeOrderBtn) {
    placeOrderBtn.textContent = selected?.value === "Online Payment" ? "✓ Pay Online & Place Order" : "✓ Place Order";
  }
}

function placeOrder() {
  const user = requireLoginForCheckout("Please login before placing an order");
  if (!user) return;

  const name = document.getElementById("ck-name")?.value.trim();
  const phone = document.getElementById("ck-phone")?.value.trim();
  const email = document.getElementById("ck-email")?.value.trim();
  const address = document.getElementById("ck-address")?.value.trim();
  const city = document.getElementById("ck-city")?.value.trim() || "Your location";
  const pincode = document.getElementById("ck-pincode")?.value.trim();
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;
  const onlineMethod = document.querySelector('input[name="onlineMethod"]:checked')?.value;
  const phoneDigits = normalizePhone(phone);

  if (!name || !phone || !address || !pincode) {
    showToast("Please fill in all required delivery fields");
    return;
  }
  if (phoneDigits.length < 10) {
    showToast("Please enter a valid phone number");
    return;
  }
  if (!paymentMethod) {
    showToast("Please choose a payment method");
    return;
  }
  if (paymentMethod === "Online Payment" && !onlineMethod) {
    showToast("Please choose a UPI / QR / card option");
    return;
  }

  const subtotal = cartTotal();
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryFee;
  const items = cart.reduce((sum, item) => sum + item.qty, 0);
  const oid = "FD" + Math.floor(100000 + Math.random() * 900000);
  const paymentStatus = paymentMethod === "Online Payment" ? `Paid Online (${onlineMethod})` : "Cash on Delivery";

  writeJSON(STORAGE_KEYS.latestOrder, {
    id: oid,
    userId: user.id,
    name,
    phone,
    email,
    address,
    city,
    pincode,
    items: cart.map((item) => ({ ...item })),
    itemCount: items,
    subtotal,
    deliveryFee,
    total,
    customer_name: name,
    status: "Order Placed",
    paymentMethod,
    onlineMethod: onlineMethod || "",
    paymentStatus,
    placedAt: new Date().toISOString(),
  });

  cart = [];
  updateNavBadges();

  const el = document.getElementById("checkoutContent");
  el.innerHTML = `
    <div class="suc-pg">
      <div class="suc-card">
        <div class="suc-ic">🎉</div>
        <div class="suc-tt">Order Placed!</div>
        <p class="suc-ms">Your fresh produce is on its way. The farmer has been notified and will dispatch within 24 hours.</p>
        <div class="suc-det">
          <div class="suc-dr"><span style="color:var(--bl)">Order ID</span><span>${oid}</span></div>
          <div class="suc-dr"><span style="color:var(--bl)">Items</span><span>${items} item${items > 1 ? "s" : ""}</span></div>
          <div class="suc-dr"><span style="color:var(--bl)">Deliver to</span><span>${city}, ${pincode}</span></div>
          <div class="suc-dr"><span style="color:var(--bl)">Payment</span><span>${paymentStatus}</span></div>
          <div class="suc-dr"><span style="color:var(--bl)">ETA</span><span>24-48 hours</span></div>
          <div class="suc-dr"><span style="color:var(--bl)">Total</span><span>₹${total}</span></div>
        </div>
        <div class="suc-acts">
          <button class="ck-btn" style="flex:1" onclick="showPage('tracking')">📦 Track Order</button>
          <button class="ck-btn" style="flex:1;background:var(--cr);color:var(--gd);border:2px solid var(--gp)" onclick="showPage('home')">🌿 Home</button>
        </div>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const languageBtn = document.getElementById("languageBtn");
  if (languageBtn) languageBtn.remove();
  loadCustomProducts();
  restoreSession();
  renderFeaturedGrid();
  renderHomeFarmers();
  if (currentPage === "products") renderProducts();
});
