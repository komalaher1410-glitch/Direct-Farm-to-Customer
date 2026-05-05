// ─── FARMERS DATA ─────────────────────────────────────────────────────────────
const farmers = [
  { id: 1, name: "Ramesh Patel", phone: "+91 98220 11234", village: "Nashik", state: "Maharashtra", lat: 20.0, lng: 73.8, crops: "Tomatoes, Onions, Grapes", since: "2019", rating: 4.8, img: "🧑‍🌾", reviews: 142, bio: "Third-generation farmer growing organic vegetables using traditional and modern techniques. Committed to zero pesticides." },
  { id: 2, name: "Sunita Devi", phone: "+91 94171 22345", village: "Amritsar", state: "Punjab", lat: 31.6, lng: 74.8, crops: "Wheat, Spinach, Cauliflower", since: "2020", rating: 4.9, img: "👩‍🌾", reviews: 98, bio: "Small-scale farmer empowering women in her village. Grows seasonal leafy vegetables with natural compost methods." },
  { id: 3, name: "Krishnaswamy R.", phone: "+91 94443 33456", village: "Coimbatore", state: "Tamil Nadu", lat: 11.0, lng: 76.9, crops: "Bananas, Coconut, Turmeric", since: "2018", rating: 4.7, img: "🧑‍🌾", reviews: 215, bio: "Expert in tropical produce. Supplies premium quality bananas and coconuts to urban markets across South India." },
  { id: 4, name: "Meera Singh", phone: "+91 95298 44567", village: "Jaipur", state: "Rajasthan", lat: 26.9, lng: 75.8, crops: "Bajra, Methi, Brinjal", since: "2021", rating: 4.6, img: "👩‍🌾", reviews: 67, bio: "Young farmer blending traditional Rajasthani farming wisdom with organic methods for healthy produce." },
  { id: 5, name: "Anand Nair", phone: "+91 96055 55678", village: "Thrissur", state: "Kerala", lat: 10.5, lng: 76.2, crops: "Coconut, Jackfruit, Pepper, Tapioca", since: "2017", rating: 4.9, img: "🧑‍🌾", reviews: 183, bio: "Spice and tropical fruit farmer from God's Own Country. Uses ancient Kerala farming practices handed down through five generations." },
  { id: 6, name: "Priya Ghosh", phone: "+91 97360 66789", village: "Murshidabad", state: "West Bengal", lat: 24.2, lng: 88.2, crops: "Mustard, Pointed Gourd, Lychee", since: "2022", rating: 4.7, img: "👩‍🌾", reviews: 54, bio: "Pioneering young woman farmer cultivating traditional Bengali vegetables and fruits. Champion of natural pest control." },
  { id: 7, name: "Harish Kumar", phone: "+91 98993 77890", village: "Agra", state: "Uttar Pradesh", lat: 27.2, lng: 78.0, crops: "Potatoes, Carrots, Garlic, Ginger", since: "2018", rating: 4.5, img: "🧑‍🌾", reviews: 112, bio: "Specialized root vegetable farmer from the fertile Yamuna plains. Grows premium potatoes, carrots and aromatic garlic." },
  { id: 8, name: "Rekha Bai", phone: "+91 99875 88901", village: "Indore", state: "Madhya Pradesh", lat: 22.7, lng: 75.8, crops: "Cumin, Coriander, Chilli, Fennel", since: "2019", rating: 4.8, img: "👩‍🌾", reviews: 89, bio: "Spice specialist from MP's rich agricultural belt. Grows premium cumin and coriander with traditional dry-farming techniques." },
  { id: 9, name: "Suresh Naidu", phone: "+91 94407 99012", village: "Vijayawada", state: "Andhra Pradesh", lat: 16.5, lng: 80.6, crops: "Chillies, Papaya, Mango, Guava", since: "2017", rating: 4.8, img: "🧑‍🌾", reviews: 203, bio: "Fruit and spice farmer from the fertile Krishna delta. Specializes in Guntur chillies and tropical fruits with export quality." },
  { id: 10, name: "Abdul Rahman", phone: "+91 98765 10123", village: "Lucknow", state: "Uttar Pradesh", lat: 26.8, lng: 80.9, crops: "Mangoes, Guava, Custard Apple, Amla", since: "2016", rating: 4.9, img: "🧑‍🌾", reviews: 178, bio: "Fruit orchard owner with 30+ year old Dussehri mango trees. His mangoes win awards at UP Mango Festival every year." },
  { id: 11, name: "Devi Prasad", phone: "+91 99620 11234", village: "Coorg", state: "Karnataka", lat: 12.3, lng: 75.7, crops: "Coconut Oil, Pepper, Cardamom, Coffee", since: "2015", rating: 4.9, img: "🧑‍🌾", reviews: 256, bio: "Five-generation spice estate farmer from Coorg. Cold-presses virgin coconut oil and grows aromatic cardamom in shade forests." },
  { id: 12, name: "Lakshmi Reddy", phone: "+91 96543 22345", village: "Guntur", state: "Andhra Pradesh", lat: 16.3, lng: 80.4, crops: "Groundnut, Sesame, Sunflower, Safflower", since: "2020", rating: 4.6, img: "👩‍🌾", reviews: 73, bio: "Oilseed crop specialist from Andhra's groundnut belt. Cold-presses her own oils preserving full nutrition and flavour." },
];

// ─── PRODUCTS DATA ─────────────────────────────────────────────────────────────
const products = [
  // ── VEGETABLES ─────────────────────────────────────────────
  { id: 1, name: "Tomatoes", nameHi: "टमाटर", price: 30, unit: "kg", farmerId: 1, farmer: "Ramesh Patel", location: "Nashik", category: "Vegetables", emoji: "🍅", stock: 150, badge: "Bestseller", desc: "Fresh, juicy tomatoes grown without pesticides. Rich in lycopene and Vitamin C. Perfect for curries, salads, and chutneys.", nutrition: { calories: 18, carbs: "3.9g", protein: "0.9g", fiber: "1.2g", vitC: "14mg" }, tags: ["Organic", "No Pesticide", "Seasonal"], reviews: [{ user: "Priya M.", rating: 5, text: "Super fresh! Arrived same day. Much better than supermarket ones." }, { user: "Arjun K.", rating: 4, text: "Good quality, great taste. Will order again." }] },
  { id: 2, name: "Onions", nameHi: "प्याज", price: 25, unit: "kg", farmerId: 1, farmer: "Ramesh Patel", location: "Nashik", category: "Vegetables", emoji: "🧅", stock: 300, badge: null, desc: "Premium Nashik red onions, famous across India for their pungent flavor and long shelf life.", nutrition: { calories: 40, carbs: "9.3g", protein: "1.1g", fiber: "1.7g", vitC: "7mg" }, tags: ["Farm Fresh", "Long Shelf Life"], reviews: [{ user: "Sneha P.", rating: 5, text: "Best onions I've had." }, { user: "Rahul S.", rating: 5, text: "Nashik onions are always superior!" }] },
  { id: 4, name: "Cauliflower", nameHi: "फूलगोभी", price: 35, unit: "piece", farmerId: 2, farmer: "Sunita Devi", location: "Amritsar", category: "Vegetables", emoji: "🥦", stock: 60, badge: null, desc: "Crisp, white cauliflower heads grown in the fertile soils of Punjab. Great for aloo gobi and stir fry.", nutrition: { calories: 25, carbs: "5g", protein: "1.9g", fiber: "2g", vitC: "48mg" }, tags: ["Seasonal", "Farm Fresh"], reviews: [{ user: "Manish T.", rating: 4, text: "Nice and firm. Perfect for a family meal." }] },
  { id: 8, name: "Brinjal", nameHi: "बैंगन", price: 28, unit: "kg", farmerId: 4, farmer: "Meera Singh", location: "Jaipur", category: "Vegetables", emoji: "🍆", stock: 120, badge: null, desc: "Tender Rajasthani brinjals, perfect for bharwa baingan and bharta.", nutrition: { calories: 25, carbs: "6g", protein: "1g", fiber: "3g", vitC: "2mg" }, tags: ["Tender", "Desert Grown"], reviews: [{ user: "Vikram B.", rating: 4, text: "Good size brinjals, made baingan bharta. Excellent taste." }] },
  { id: 11, name: "Pointed Gourd", nameHi: "परवल", price: 45, unit: "kg", farmerId: 6, farmer: "Priya Ghosh", location: "Murshidabad", category: "Vegetables", emoji: "🥒", stock: 65, badge: "Regional", desc: "A beloved Bengali vegetable, perfect for potol bhaja. Tender skin, sweet flesh.", nutrition: { calories: 20, carbs: "3.7g", protein: "2g", fiber: "3g", vitC: "29mg" }, tags: ["Bengali", "Antioxidant", "Tender"], reviews: [{ user: "Tanmoy D.", rating: 5, text: "So hard to find fresh potol in the city!" }] },
  { id: 15, name: "Potato", nameHi: "आलू", price: 22, unit: "kg", farmerId: 7, farmer: "Harish Kumar", location: "Agra", category: "Vegetables", emoji: "🥔", stock: 400, badge: "Bestseller", desc: "Premium Agra potatoes with thin skin and floury texture. The backbone of Indian cooking — from aloo paratha to biryani.", nutrition: { calories: 77, carbs: "17g", protein: "2g", fiber: "2.2g", vitC: "19mg" }, tags: ["Staple", "Fresh Harvest", "Bulk Available"], reviews: [{ user: "Deepa S.", rating: 5, text: "Perfect potatoes! Floury inside, great for mashing." }, { user: "Amit G.", rating: 4, text: "Good quality, ordered 10kg. All perfect." }] },
  { id: 16, name: "Cabbage", nameHi: "पत्तागोभी", price: 20, unit: "kg", farmerId: 2, farmer: "Sunita Devi", location: "Amritsar", category: "Vegetables", emoji: "🥬", stock: 90, badge: null, desc: "Crisp and fresh cabbage heads from Punjab farms. Perfect for coleslaw, stir-fry, and stuffed rolls.", nutrition: { calories: 25, carbs: "5.8g", protein: "1.3g", fiber: "2.5g", vitC: "36mg" }, tags: ["Fresh", "Crunchy", "Seasonal"], reviews: [{ user: "Neha K.", rating: 4, text: "Very fresh and crispy cabbage. Made manchurian with it." }] },
  { id: 17, name: "Capsicum", nameHi: "शिमला मिर्च", price: 60, unit: "kg", farmerId: 1, farmer: "Ramesh Patel", location: "Nashik", category: "Vegetables", emoji: "🫑", stock: 75, badge: null, desc: "Vibrant green, red and yellow capsicums grown in Maharashtra's cool hills. Sweet, crunchy and packed with Vitamin C.", nutrition: { calories: 31, carbs: "6g", protein: "1g", fiber: "2.1g", vitC: "128mg" }, tags: ["Colourful", "Vitamin C Rich", "Farm Fresh"], reviews: [{ user: "Rohan M.", rating: 5, text: "Fresh and crunchy! Added to pasta and it was great." }] },
  { id: 18, name: "Green Chilli", nameHi: "हरी मिर्च", price: 40, unit: "kg", farmerId: 9, farmer: "Suresh Naidu", location: "Vijayawada", category: "Vegetables", emoji: "🌶️", stock: 100, badge: null, desc: "Fresh spicy green chillies from Andhra Pradesh — the heat capital of India. Perfect for pickles, curries and chutneys.", nutrition: { calories: 40, carbs: "8.8g", protein: "2g", fiber: "1.5g", vitC: "243mg" }, tags: ["Spicy", "Andhra", "Fresh"], reviews: [{ user: "Srikanth V.", rating: 5, text: "Proper spicy Andhra chillies! Perfect for pickle." }] },
  { id: 19, name: "Carrot", nameHi: "गाजर", price: 35, unit: "kg", farmerId: 7, farmer: "Harish Kumar", location: "Agra", category: "Vegetables", emoji: "🥕", stock: 130, badge: null, desc: "Sweet, crunchy Agra carrots rich in beta-carotene. Perfect for gajar halwa, salads, and juicing.", nutrition: { calories: 41, carbs: "10g", protein: "0.9g", fiber: "2.8g", vitC: "6mg" }, tags: ["Beta-Carotene", "Sweet", "Farm Fresh"], reviews: [{ user: "Kavita J.", rating: 5, text: "Made gajar halwa — it was so sweet and delicious!" }] },
  { id: 20, name: "Radish", nameHi: "मूली", price: 20, unit: "kg", farmerId: 7, farmer: "Harish Kumar", location: "Agra", category: "Vegetables", emoji: "🌸", stock: 100, badge: null, desc: "Crisp white radish freshly pulled from the ground. A winter staple for parathas, pickles and salads.", nutrition: { calories: 16, carbs: "3.4g", protein: "0.7g", fiber: "1.6g", vitC: "14mg" }, tags: ["Seasonal", "Fresh", "Crunchy"], reviews: [{ user: "Pooja L.", rating: 4, text: "Fresh mooli, great for parathas." }] },
  { id: 21, name: "Beetroot", nameHi: "चुकंदर", price: 30, unit: "kg", farmerId: 7, farmer: "Harish Kumar", location: "Agra", category: "Vegetables", emoji: "🟣", stock: 80, badge: null, desc: "Deep red beetroots rich in iron and nitrates. Great for salads, juices, and as a natural food colouring.", nutrition: { calories: 43, carbs: "9.6g", protein: "1.6g", fiber: "2.8g", vitC: "5mg" }, tags: ["Iron Rich", "Antioxidant", "Fresh"], reviews: [{ user: "Anita B.", rating: 5, text: "Great quality beetroot. Made a lovely salad." }] },
  { id: 22, name: "Pumpkin", nameHi: "कद्दू", price: 25, unit: "kg", farmerId: 4, farmer: "Meera Singh", location: "Jaipur", category: "Vegetables", emoji: "🎃", stock: 110, badge: null, desc: "Sweet orange pumpkins from Rajasthan. Perfect for halwa, sabzi and soups. Rich in Vitamin A.", nutrition: { calories: 26, carbs: "6.5g", protein: "1g", fiber: "0.5g", vitC: "9mg" }, tags: ["Vitamin A", "Sweet", "Seasonal"], reviews: [{ user: "Rekha G.", rating: 4, text: "Good quality pumpkin. Made halwa, it was delicious." }] },
  { id: 23, name: "Bottle Gourd", nameHi: "लौकी", price: 22, unit: "piece", farmerId: 4, farmer: "Meera Singh", location: "Jaipur", category: "Vegetables", emoji: "🥦", stock: 85, badge: null, desc: "Fresh bottle gourd — a cooling summer vegetable. High water content, low calories. Perfect for dal and kofta.", nutrition: { calories: 14, carbs: "3.4g", protein: "0.6g", fiber: "0.5g", vitC: "10mg" }, tags: ["Cooling", "Low Calorie", "Fresh"], reviews: [{ user: "Sunita K.", rating: 4, text: "Good fresh lauki. Made kofta curry — excellent!" }] },
  { id: 24, name: "Bitter Gourd", nameHi: "करेला", price: 50, unit: "kg", farmerId: 9, farmer: "Suresh Naidu", location: "Vijayawada", category: "Vegetables", emoji: "🟢", stock: 60, badge: "Medicinal", desc: "Fresh bitter gourds known for their blood sugar regulating properties. A diabetic-friendly vegetable.", nutrition: { calories: 17, carbs: "3.7g", protein: "1g", fiber: "2.8g", vitC: "84mg" }, tags: ["Diabetic Friendly", "Medicinal", "Fresh"], reviews: [{ user: "Ramesh D.", rating: 5, text: "Perfect karela! Doctor recommended. Very fresh." }] },
  { id: 25, name: "Lady Finger (Okra)", nameHi: "भिंडी", price: 45, unit: "kg", farmerId: 9, farmer: "Suresh Naidu", location: "Vijayawada", category: "Vegetables", emoji: "💚", stock: 95, badge: null, desc: "Tender green okra freshly harvested. No sliminess when cooked correctly. Perfect for bhindi masala and sambar.", nutrition: { calories: 33, carbs: "7.5g", protein: "1.9g", fiber: "3.2g", vitC: "23mg" }, tags: ["Tender", "Fresh Harvest", "High Fiber"], reviews: [{ user: "Meena P.", rating: 5, text: "Crispy fresh bhindi! Made bhindi masala, everyone loved it." }] },
  { id: 26, name: "French Beans", nameHi: "फ्रेंच बीन्स", price: 55, unit: "kg", farmerId: 2, farmer: "Sunita Devi", location: "Amritsar", category: "Vegetables", emoji: "🫘", stock: 70, badge: null, desc: "Crisp, slender French beans from Punjab. High in protein and fibre. Great for stir fry and mixed veg curry.", nutrition: { calories: 31, carbs: "7g", protein: "1.8g", fiber: "2.7g", vitC: "12mg" }, tags: ["High Protein", "Fresh", "Crunchy"], reviews: [{ user: "Gurpreet K.", rating: 4, text: "Fresh and crunchy beans. Made stir fry with them." }] },
  { id: 27, name: "Garlic", nameHi: "लहसुन", price: 150, unit: "kg", farmerId: 7, farmer: "Harish Kumar", location: "Agra", category: "Vegetables", emoji: "🧄", stock: 80, badge: "Premium", desc: "Premium Agra garlic with strong aroma and rich flavour. The foundation of Indian cooking. Fresh, pungent and long-lasting.", nutrition: { calories: 149, carbs: "33g", protein: "6.4g", fiber: "2.1g", vitC: "31mg" }, tags: ["Aromatic", "Medicinal", "Long Lasting"], reviews: [{ user: "Anjali S.", rating: 5, text: "Very fresh and fragrant garlic. Lasts weeks!" }, { user: "Vivek M.", rating: 5, text: "Nothing like fresh farm garlic." }] },
  { id: 28, name: "Ginger", nameHi: "अदरक", price: 100, unit: "kg", farmerId: 7, farmer: "Harish Kumar", location: "Agra", category: "Vegetables", emoji: "🫚", stock: 90, badge: null, desc: "Fresh, juicy ginger root with intense flavour and powerful medicinal properties. A must-have in every Indian kitchen.", nutrition: { calories: 80, carbs: "18g", protein: "1.8g", fiber: "2g", vitC: "5mg" }, tags: ["Medicinal", "Fresh", "Aromatic"], reviews: [{ user: "Dr. Patel", rating: 5, text: "Best ginger I've used. Very juicy and spicy." }] },
  { id: 29, name: "Drumstick", nameHi: "सहजन", price: 40, unit: "bunch", farmerId: 3, farmer: "Krishnaswamy R.", location: "Coimbatore", category: "Vegetables", emoji: "🌿", stock: 55, badge: "Superfood", desc: "Fresh drumsticks (moringa) from Tamil Nadu. A nutritional powerhouse packed with iron, calcium and vitamins.", nutrition: { calories: 37, carbs: "8.5g", protein: "2.1g", fiber: "3.7g", vitC: "141mg" }, tags: ["Superfood", "Iron Rich", "South Indian"], reviews: [{ user: "Lakshmi N.", rating: 5, text: "Fresh drumstick for sambar! Exactly what I needed." }] },
  { id: 30, name: "Sweet Corn", nameHi: "मक्का", price: 30, unit: "piece", farmerId: 1, farmer: "Ramesh Patel", location: "Nashik", category: "Vegetables", emoji: "🌽", stock: 120, badge: null, desc: "Sweet, juicy corn cobs picked at peak ripeness. Perfect for bhutta, poha and corn salads.", nutrition: { calories: 86, carbs: "19g", protein: "3.2g", fiber: "2.7g", vitC: "7mg" }, tags: ["Sweet", "Fresh", "Seasonal"], reviews: [{ user: "Rahul D.", rating: 5, text: "Super sweet corn! Made corn salad, it was amazing." }] },

  // ── LEAFY GREENS ────────────────────────────────────────────
  { id: 3, name: "Spinach", nameHi: "पालक", price: 20, unit: "bunch", farmerId: 2, farmer: "Sunita Devi", location: "Amritsar", category: "Leafy Greens", emoji: "🥬", stock: 80, badge: "Seasonal", desc: "Freshly harvested spinach bunches, iron-rich and perfect for saag and smoothies. Grown with natural compost.", nutrition: { calories: 23, carbs: "3.6g", protein: "2.9g", fiber: "2.2g", vitC: "28mg" }, tags: ["Iron Rich", "Organic", "Freshly Cut"], reviews: [{ user: "Kavita R.", rating: 5, text: "So fresh and green! Made palak paneer — tasted amazing." }] },
  { id: 7, name: "Methi Leaves", nameHi: "मेथी", price: 15, unit: "bunch", farmerId: 4, farmer: "Meera Singh", location: "Jaipur", category: "Leafy Greens", emoji: "🌱", stock: 90, badge: null, desc: "Fresh, slightly bitter fenugreek leaves. Great for parathas and curries. A staple of North Indian cuisine.", nutrition: { calories: 49, carbs: "6g", protein: "4.4g", fiber: "7.4g", vitC: "3mg" }, tags: ["Traditional", "Ayurvedic", "Seasonal"], reviews: [{ user: "Pooja G.", rating: 5, text: "Very fresh methi! Made methi parathas and they were delicious." }] },
  { id: 31, name: "Coriander", nameHi: "धनिया पत्ता", price: 15, unit: "bunch", farmerId: 8, farmer: "Rekha Bai", location: "Indore", category: "Leafy Greens", emoji: "🌿", stock: 150, badge: null, desc: "Fresh coriander (dhania) bunches bursting with aroma. Essential for garnishing every Indian dish from dal to biryani.", nutrition: { calories: 23, carbs: "3.7g", protein: "2.1g", fiber: "2.8g", vitC: "27mg" }, tags: ["Aromatic", "Fresh Daily", "Essential Herb"], reviews: [{ user: "Sunita V.", rating: 5, text: "So fresh and fragrant! Lasts days in the fridge." }] },
  { id: 32, name: "Curry Leaves", nameHi: "कड़ी पत्ता", price: 20, unit: "bunch", farmerId: 3, farmer: "Krishnaswamy R.", location: "Coimbatore", category: "Leafy Greens", emoji: "🌿", stock: 100, badge: "Essential", desc: "Fresh curry leaves straight from the tree. The quintessential South Indian flavour for tadka, sambars and chutneys.", nutrition: { calories: 108, carbs: "18.7g", protein: "6.1g", fiber: "6.4g", vitC: "4mg" }, tags: ["South Indian", "Aromatic", "Fresh"], reviews: [{ user: "Radha K.", rating: 5, text: "Amazing aroma! Nothing like fresh curry leaves." }] },
  { id: 33, name: "Mint", nameHi: "पुदीना", price: 15, unit: "bunch", farmerId: 8, farmer: "Rekha Bai", location: "Indore", category: "Leafy Greens", emoji: "🌿", stock: 120, badge: null, desc: "Fresh, cooling mint leaves. Essential for chutney, raita, mojitos and biryanis. Grown pesticide-free.", nutrition: { calories: 70, carbs: "14.9g", protein: "3.7g", fiber: "8g", vitC: "31mg" }, tags: ["Cooling", "Aromatic", "Pesticide Free"], reviews: [{ user: "Fatima R.", rating: 5, text: "Very fresh mint! Made an amazing pudina chutney." }] },
  { id: 34, name: "Mustard Greens", nameHi: "सरसों साग", price: 25, unit: "kg", farmerId: 2, farmer: "Sunita Devi", location: "Amritsar", category: "Leafy Greens", emoji: "🥬", stock: 70, badge: "Seasonal", desc: "Fresh sarson ka saag — the winter delicacy of Punjab. Freshly harvested mustard leaves with a slight peppery taste.", nutrition: { calories: 27, carbs: "4.7g", protein: "2.7g", fiber: "3.2g", vitC: "70mg" }, tags: ["Punjab Favourite", "Winter Special", "Organic"], reviews: [{ user: "Harpreet S.", rating: 5, text: "Authentic sarson saag! Made with makki roti — heaven!" }] },
  { id: 35, name: "Amaranth Leaves", nameHi: "चौलाई", price: 18, unit: "bunch", farmerId: 4, farmer: "Meera Singh", location: "Jaipur", category: "Leafy Greens", emoji: "🌱", stock: 65, badge: null, desc: "Nutritious amaranth (chaulai) leaves rich in iron and calcium. A traditional superfood used in stir fry and soups.", nutrition: { calories: 23, carbs: "4g", protein: "2.3g", fiber: "1.8g", vitC: "43mg" }, tags: ["Iron Rich", "Traditional", "Superfood"], reviews: [{ user: "Geeta M.", rating: 4, text: "Very nutritious. Made chaulai sabzi for the kids." }] },
  { id: 36, name: "Bathua Leaves", nameHi: "बथुआ", price: 15, unit: "bunch", farmerId: 2, farmer: "Sunita Devi", location: "Amritsar", category: "Leafy Greens", emoji: "🌿", stock: 50, badge: "Seasonal", desc: "Wild bathua (chenopodium) leaves — a winter green rich in iron. Perfect for parathas, raita and saag.", nutrition: { calories: 43, carbs: "7.3g", protein: "3.7g", fiber: "4g", vitC: "16mg" }, tags: ["Wild Harvest", "Iron Rich", "Winter Seasonal"], reviews: [{ user: "Lata P.", rating: 5, text: "Rare to find! Made bathua paratha, it was wonderful." }] },
  { id: 37, name: "Dill Leaves", nameHi: "सुआ", price: 20, unit: "bunch", farmerId: 8, farmer: "Rekha Bai", location: "Indore", category: "Leafy Greens", emoji: "🌿", stock: 60, badge: null, desc: "Fragrant dill (suwa) leaves with a distinct anise-like flavour. Perfect for fish dishes, raita and chutneys.", nutrition: { calories: 43, carbs: "7g", protein: "3.5g", fiber: "2.1g", vitC: "85mg" }, tags: ["Aromatic", "Medicinal", "Digestive"], reviews: [{ user: "Priti S.", rating: 4, text: "Fresh dill! Added to raita, tasted amazing." }] },
  { id: 38, name: "Moringa Leaves", nameHi: "मुनगा पत्ता", price: 30, unit: "bunch", farmerId: 3, farmer: "Krishnaswamy R.", location: "Coimbatore", category: "Leafy Greens", emoji: "🌿", stock: 55, badge: "Superfood", desc: "Fresh moringa (drumstick) leaves — a nutritional powerhouse with 92 nutrients. The tree of life from Tamil Nadu.", nutrition: { calories: 64, carbs: "8.3g", protein: "9.4g", fiber: "2g", vitC: "220mg" }, tags: ["Superfood", "92 Nutrients", "Medicinal"], reviews: [{ user: "Dr. Rajan V.", rating: 5, text: "Amazing nutrition! Adding to smoothies daily." }] },

  // ── FRUITS ──────────────────────────────────────────────────
  { id: 5, name: "Bananas", nameHi: "केला", price: 40, unit: "dozen", farmerId: 3, farmer: "Krishnaswamy R.", location: "Coimbatore", category: "Fruits", emoji: "🍌", stock: 200, badge: "Bulk Deal", desc: "Sweet Nendran and Robusta bananas freshly cut from the farm. Rich in potassium and natural energy.", nutrition: { calories: 89, carbs: "23g", protein: "1.1g", fiber: "2.6g", vitC: "8mg" }, tags: ["Energy Fruit", "No Chemicals"], reviews: [{ user: "Lakshmi V.", rating: 5, text: "Nendran bananas are the best! So sweet and fresh." }] },
  { id: 9, name: "Jackfruit", nameHi: "कटहल", price: 80, unit: "kg", farmerId: 5, farmer: "Anand Nair", location: "Thrissur", category: "Fruits", emoji: "🟡", stock: 40, badge: "Seasonal", desc: "Raw and ripe jackfruit from Kerala's tropical farms. Perfect for chakka curry, payasam, or pulled vegan preparations.", nutrition: { calories: 95, carbs: "23g", protein: "1.7g", fiber: "1.5g", vitC: "14mg" }, tags: ["Tropical", "Seasonal", "Organic"], reviews: [{ user: "Deepa M.", rating: 5, text: "Authentic Kerala jackfruit! Made chakka curry and it was divine." }] },
  { id: 13, name: "Grapes", nameHi: "अंगूर", price: 90, unit: "kg", farmerId: 1, farmer: "Ramesh Patel", location: "Nashik", category: "Fruits", emoji: "🍇", stock: 80, badge: "Limited", desc: "Nashik's world-famous Thompson Seedless and Sharad Seedless varieties. Plump, sweet and freshly harvested.", nutrition: { calories: 69, carbs: "18g", protein: "0.7g", fiber: "0.9g", vitC: "10mg" }, tags: ["Nashik", "Seedless", "Sweet"], reviews: [{ user: "Sanjay M.", rating: 5, text: "These are the sweetest grapes I've tasted. Perfectly ripe." }] },
  { id: 14, name: "Coconut", nameHi: "नारियल", price: 35, unit: "piece", farmerId: 5, farmer: "Anand Nair", location: "Thrissur", category: "Fruits", emoji: "🥥", stock: 150, badge: "Bestseller", desc: "Tender and mature Kerala coconuts directly from palm groves. Fresh coconut milk, chutney, and cooking — all in one nut.", nutrition: { calories: 354, carbs: "15g", protein: "3g", fiber: "9g", vitC: "3mg" }, tags: ["Kerala", "Fresh", "Versatile"], reviews: [{ user: "Reshma K.", rating: 5, text: "Super fresh! Made coconut milk and it was richer than store bought." }] },
  { id: 39, name: "Mango", nameHi: "आम", price: 80, unit: "kg", farmerId: 10, farmer: "Abdul Rahman", location: "Lucknow", category: "Fruits", emoji: "🥭", stock: 100, badge: "Seasonal", desc: "Premium Dussehri mangoes from Lucknow — the King of Mangoes. Aromatic, fibre-free pulp and heavenly sweetness.", nutrition: { calories: 60, carbs: "15g", protein: "0.8g", fiber: "1.6g", vitC: "36mg" }, tags: ["King of Mangoes", "Dussehri", "Aromatic"], reviews: [{ user: "Seema J.", rating: 5, text: "Best mangoes ever! Dussehri from Lucknow is unbeatable." }, { user: "Vivek K.", rating: 5, text: "Bought 5kg. Not a single bad mango!" }] },
  { id: 40, name: "Papaya", nameHi: "पपीता", price: 40, unit: "kg", farmerId: 9, farmer: "Suresh Naidu", location: "Vijayawada", category: "Fruits", emoji: "🧡", stock: 80, badge: null, desc: "Sweet, ripe papaya rich in digestive enzymes (papain). Perfect for breakfast, smoothies and as a natural digestive.", nutrition: { calories: 43, carbs: "11g", protein: "0.5g", fiber: "1.7g", vitC: "62mg" }, tags: ["Digestive", "Vitamin C", "Fresh"], reviews: [{ user: "Sridevi N.", rating: 5, text: "Very sweet and ripe papaya. Made papaya smoothie — delicious!" }] },
  { id: 41, name: "Guava", nameHi: "अमरूद", price: 50, unit: "kg", farmerId: 10, farmer: "Abdul Rahman", location: "Lucknow", category: "Fruits", emoji: "🟢", stock: 90, badge: null, desc: "Crisp Lucknow-variety guavas with pink flesh and sweet tropical aroma. 4x more Vitamin C than oranges!", nutrition: { calories: 68, carbs: "14g", protein: "2.6g", fiber: "5.4g", vitC: "228mg" }, tags: ["High Vitamin C", "Pink Flesh", "Fresh"], reviews: [{ user: "Pooja A.", rating: 5, text: "So sweet and fragrant! Lucknow guavas are special." }] },
  { id: 42, name: "Pomegranate", nameHi: "अनार", price: 120, unit: "kg", farmerId: 1, farmer: "Ramesh Patel", location: "Nashik", category: "Fruits", emoji: "🍎", stock: 60, badge: "Premium", desc: "Ruby-red Nashik pomegranates — Bhagwa variety. Every seed bursts with sweet-tart juice. Rich in antioxidants.", nutrition: { calories: 83, carbs: "19g", protein: "1.7g", fiber: "4g", vitC: "10mg" }, tags: ["Antioxidant Rich", "Bhagwa Variety", "Premium"], reviews: [{ user: "Archana M.", rating: 5, text: "Perfect pomegranates! Every seed was juicy and sweet." }] },
  { id: 43, name: "Watermelon", nameHi: "तरबूज", price: 30, unit: "kg", farmerId: 9, farmer: "Suresh Naidu", location: "Vijayawada", category: "Fruits", emoji: "🍉", stock: 200, badge: "Summer Hit", desc: "Juicy, sweet watermelons from Andhra Pradesh. 92% water content — the perfect summer cooler. Seedless varieties available.", nutrition: { calories: 30, carbs: "8g", protein: "0.6g", fiber: "0.4g", vitC: "8mg" }, tags: ["Summer Cooler", "Hydrating", "Sweet"], reviews: [{ user: "Ramesh B.", rating: 5, text: "Very sweet and red inside. Perfect summer treat!" }] },
  { id: 44, name: "Pineapple", nameHi: "अनानस", price: 60, unit: "piece", farmerId: 5, farmer: "Anand Nair", location: "Thrissur", category: "Fruits", emoji: "🍍", stock: 70, badge: null, desc: "Tropical Kerala pineapples bursting with sweet-tangy juice. Rich in bromelain enzymes for digestion. Perfect for juicing.", nutrition: { calories: 50, carbs: "13g", protein: "0.5g", fiber: "1.4g", vitC: "47mg" }, tags: ["Tropical", "Digestive", "Fresh"], reviews: [{ user: "Nair M.", rating: 4, text: "Sweet and juicy! Made pineapple raita, family loved it." }] },
  { id: 45, name: "Chikoo (Sapota)", nameHi: "चीकू", price: 60, unit: "kg", farmerId: 3, farmer: "Krishnaswamy R.", location: "Coimbatore", category: "Fruits", emoji: "🟤", stock: 65, badge: null, desc: "Sweet, grainy chikoo with a unique malt-like flavour. Rich in dietary fibre and quick energy. A comfort fruit.", nutrition: { calories: 83, carbs: "20g", protein: "0.4g", fiber: "5.3g", vitC: "14mg" }, tags: ["Sweet", "High Fiber", "Energy Fruit"], reviews: [{ user: "Meera T.", rating: 5, text: "Such sweet chikoos! Reminded me of childhood." }] },
  { id: 46, name: "Amla (Indian Gooseberry)", nameHi: "आंवला", price: 80, unit: "kg", farmerId: 10, farmer: "Abdul Rahman", location: "Lucknow", category: "Fruits", emoji: "🟢", stock: 75, badge: "Superfood", desc: "Fresh amla with the highest natural Vitamin C content of any fruit. Boosts immunity, hair and skin health.", nutrition: { calories: 44, carbs: "10g", protein: "0.9g", fiber: "4.3g", vitC: "478mg" }, tags: ["Highest Vitamin C", "Immunity Booster", "Ayurvedic"], reviews: [{ user: "Ayurveda Doc", rating: 5, text: "Fresh amla is 20x better than amla powder. Excellent quality!" }] },
  { id: 47, name: "Lime", nameHi: "नींबू", price: 30, unit: "dozen", farmerId: 3, farmer: "Krishnaswamy R.", location: "Coimbatore", category: "Fruits", emoji: "🍋", stock: 200, badge: null, desc: "Juicy seedless limes from South India. The everyday essential for dal, chaas, nimbu pani and every Indian meal.", nutrition: { calories: 20, carbs: "7g", protein: "0.5g", fiber: "1.9g", vitC: "29mg" }, tags: ["Juicy", "Everyday Essential", "Fresh"], reviews: [{ user: "Rashmi G.", rating: 5, text: "Very juicy limes! Great quality." }] },
  { id: 48, name: "Custard Apple", nameHi: "सीताफल", price: 100, unit: "kg", farmerId: 9, farmer: "Suresh Naidu", location: "Vijayawada", category: "Fruits", emoji: "💚", stock: 45, badge: "Seasonal", desc: "Creamy, sweet custard apples (sitaphal) from Andhra. A tropical delicacy available only for a short season.", nutrition: { calories: 101, carbs: "25g", protein: "1.7g", fiber: "2.4g", vitC: "19mg" }, tags: ["Seasonal", "Creamy", "Tropical"], reviews: [{ user: "Jyoti B.", rating: 5, text: "Very creamy and sweet! Limited season, stocked up." }] },
  { id: 49, name: "Lychee", nameHi: "लीची", price: 100, unit: "kg", farmerId: 6, farmer: "Priya Ghosh", location: "Murshidabad", category: "Fruits", emoji: "🔴", stock: 50, badge: "Seasonal", desc: "Fragrant Bengal lychees — a summer luxury. Crisp white flesh, floral aroma, natural sweetness.", nutrition: { calories: 66, carbs: "17g", protein: "0.8g", fiber: "1.3g", vitC: "72mg" }, tags: ["Bengal Special", "Seasonal", "Aromatic"], reviews: [{ user: "Tanmoy G.", rating: 5, text: "Best lychees! Straight from Bengal. Sweet and fragrant." }] },

  // ── SPICES ──────────────────────────────────────────────────
  { id: 6, name: "Turmeric", nameHi: "हल्दी", price: 120, unit: "kg", farmerId: 3, farmer: "Krishnaswamy R.", location: "Coimbatore", category: "Spices", emoji: "🌿", stock: 50, badge: "Premium", desc: "Organic Erode turmeric with high curcumin content. Sun-dried and naturally processed. The gold standard of Indian spices.", nutrition: { calories: 354, carbs: "65g", protein: "8g", fiber: "21g", vitC: "0mg" }, tags: ["High Curcumin", "Sun Dried", "Organic"], reviews: [{ user: "Ananya S.", rating: 5, text: "The color and aroma is incredible. Nothing like store-bought." }] },
  { id: 10, name: "Black Pepper", nameHi: "काली मिर्च", price: 180, unit: "100g", farmerId: 5, farmer: "Anand Nair", location: "Thrissur", category: "Spices", emoji: "⚫", stock: 70, badge: "Premium", desc: "Malabar black pepper, the King of Spices. Hand-harvested and sun-dried to preserve essential oils and heat.", nutrition: { calories: 251, carbs: "64g", protein: "10g", fiber: "25g", vitC: "0mg" }, tags: ["Malabar", "Hand Picked", "Aromatic"], reviews: [{ user: "Nair S.", rating: 5, text: "Best pepper I've ever used. Incredible aroma and heat." }] },
  { id: 50, name: "Cumin (Jeera)", nameHi: "जीरा", price: 200, unit: "100g", farmerId: 8, farmer: "Rekha Bai", location: "Indore", category: "Spices", emoji: "🌾", stock: 80, badge: "Premium", desc: "Freshly harvested cumin seeds from Madhya Pradesh — the world's largest jeera producer. Intensely aromatic and earthy.", nutrition: { calories: 375, carbs: "44g", protein: "18g", fiber: "11g", vitC: "8mg" }, tags: ["Premium MP", "Aromatic", "Fresh Harvest"], reviews: [{ user: "Chef Sharma", rating: 5, text: "Best jeera quality I've found! The aroma is extraordinary." }] },
  { id: 51, name: "Coriander Seeds", nameHi: "धनिया बीज", price: 80, unit: "250g", farmerId: 8, farmer: "Rekha Bai", location: "Indore", category: "Spices", emoji: "🟤", stock: 100, badge: null, desc: "Freshly dried coriander seeds with a warm, citrusy aroma. The base spice for every masala blend and curry powder.", nutrition: { calories: 298, carbs: "55g", protein: "12g", fiber: "41g", vitC: "21mg" }, tags: ["Citrusy", "Fresh Dried", "Aromatic"], reviews: [{ user: "Hema K.", rating: 5, text: "Amazing aroma! Made homemade garam masala with these." }] },
  { id: 52, name: "Red Chilli", nameHi: "लाल मिर्च", price: 150, unit: "100g", farmerId: 9, farmer: "Suresh Naidu", location: "Vijayawada", category: "Spices", emoji: "🌶️", stock: 90, badge: "Hot!", desc: "Dried Guntur red chillies — among the hottest in the world. Deep red colour, intense heat and a fruity undertone.", nutrition: { calories: 282, carbs: "50g", protein: "12g", fiber: "27g", vitC: "0mg" }, tags: ["Guntur Special", "Very Hot", "Intense Colour"], reviews: [{ user: "Spice Lover", rating: 5, text: "Proper Guntur heat! Transforms any dish." }] },
  { id: 53, name: "Cardamom (Elaichi)", nameHi: "इलायची", price: 300, unit: "50g", farmerId: 11, farmer: "Devi Prasad", location: "Coorg", category: "Spices", emoji: "💚", stock: 40, badge: "Premium", desc: "Green Coorg cardamom — the Queen of Spices. Intensely aromatic with a cooling, sweet-spicy flavour perfect for chai and sweets.", nutrition: { calories: 311, carbs: "68g", protein: "11g", fiber: "28g", vitC: "21mg" }, tags: ["Queen of Spices", "Coorg Premium", "Aromatic"], reviews: [{ user: "Tea Lover", rating: 5, text: "Cardamom from Coorg is on another level!" }] },
  { id: 54, name: "Fenugreek Seeds", nameHi: "मेथी दाना", price: 60, unit: "250g", farmerId: 4, farmer: "Meera Singh", location: "Jaipur", category: "Spices", emoji: "🟡", stock: 100, badge: null, desc: "Fresh dried fenugreek seeds with a distinctive bitter-sweet flavour. Essential for spice blends, pickles and diabetes management.", nutrition: { calories: 323, carbs: "58g", protein: "23g", fiber: "25g", vitC: "3mg" }, tags: ["Medicinal", "Diabetes Friendly", "Traditional"], reviews: [{ user: "Health Conscious", rating: 4, text: "Good quality methi seeds. Using for diabetes management." }] },
  { id: 55, name: "Mustard Seeds", nameHi: "राई / सरसों", price: 50, unit: "250g", farmerId: 6, farmer: "Priya Ghosh", location: "Murshidabad", category: "Spices", emoji: "🟤", stock: 120, badge: null, desc: "Small black mustard seeds from Bengal's mustard belt. The essential tempering spice for South Indian and Bengali cooking.", nutrition: { calories: 508, carbs: "28g", protein: "26g", fiber: "12g", vitC: "7mg" }, tags: ["Tempering Essential", "Bengal Mustard", "Fresh"], reviews: [{ user: "Cook from Kerala", rating: 5, text: "Best quality rai! Perfect crackle in hot oil." }] },
  { id: 56, name: "Ajwain (Carom Seeds)", nameHi: "अजवाइन", price: 80, unit: "100g", farmerId: 8, farmer: "Rekha Bai", location: "Indore", category: "Spices", emoji: "🌾", stock: 75, badge: "Digestive", desc: "Aromatic carom seeds with intense thyme-like flavour. A powerful digestive aid and essential for puris, biscuits and tadka.", nutrition: { calories: 305, carbs: "43g", protein: "18g", fiber: "39g", vitC: "24mg" }, tags: ["Digestive", "Aromatic", "Traditional"], reviews: [{ user: "Naturopath", rating: 5, text: "Excellent quality ajwain. Great for digestion." }] },
  { id: 57, name: "Fennel Seeds (Saunf)", nameHi: "सौंफ", price: 90, unit: "100g", farmerId: 8, farmer: "Rekha Bai", location: "Indore", category: "Spices", emoji: "🟢", stock: 80, badge: null, desc: "Fresh green fennel seeds with a sweet, anise-like flavour. The perfect after-meal mouth freshener and a key spice in biryani.", nutrition: { calories: 345, carbs: "52g", protein: "15g", fiber: "39g", vitC: "21mg" }, tags: ["Mouth Freshener", "Digestive", "Sweet Anise"], reviews: [{ user: "Anita M.", rating: 5, text: "Love the fresh green colour and aroma!" }] },
  { id: 58, name: "Cloves (Laung)", nameHi: "लौंग", price: 250, unit: "50g", farmerId: 11, farmer: "Devi Prasad", location: "Coorg", category: "Spices", emoji: "🟤", stock: 50, badge: "Premium", desc: "Whole dried cloves from Coorg's spice estates. Intensely aromatic with natural oil. Essential for biryani and masalas.", nutrition: { calories: 274, carbs: "66g", protein: "6g", fiber: "34g", vitC: "11mg" }, tags: ["Coorg Grown", "High Oil Content", "Premium"], reviews: [{ user: "Chef Priya", rating: 5, text: "These cloves have so much more aroma than supermarket ones!" }] },
  { id: 59, name: "Cinnamon (Dalchini)", nameHi: "दालचीनी", price: 120, unit: "100g", farmerId: 11, farmer: "Devi Prasad", location: "Coorg", category: "Spices", emoji: "🟤", stock: 60, badge: null, desc: "True Ceylon cinnamon sticks from Karnataka's spice belt. Sweet, delicate flavour — far superior to cassia.", nutrition: { calories: 247, carbs: "81g", protein: "4g", fiber: "53g", vitC: "4mg" }, tags: ["True Ceylon", "Sweet Spice", "Authentic"], reviews: [{ user: "Baker Ritu", rating: 5, text: "Real cinnamon! Used for cinnamon rolls, perfect flavour." }] },

  // ── OILS ────────────────────────────────────────────────────
  { id: 12, name: "Mustard Oil", nameHi: "सरसों का तेल", price: 220, unit: "litre", farmerId: 6, farmer: "Priya Ghosh", location: "Murshidabad", category: "Oils", emoji: "🫙", stock: 35, badge: "Cold Pressed", desc: "Cold-pressed kachi ghani mustard oil from Bengal's finest mustard fields. Essential for authentic Bengali cooking.", nutrition: { calories: 884, carbs: "0g", protein: "0g", fiber: "0g", vitC: "0mg" }, tags: ["Cold Pressed", "Kachi Ghani", "Pure"], reviews: [{ user: "Aritra B.", rating: 5, text: "Real kachi ghani taste! Transforms every dish instantly." }] },
  { id: 60, name: "Coconut Oil", nameHi: "नारियल तेल", price: 280, unit: "litre", farmerId: 5, farmer: "Anand Nair", location: "Thrissur", category: "Oils", emoji: "🥥", stock: 45, badge: null, desc: "Traditional Kerala virgin coconut oil pressed from fresh coconuts. Fragrant, pure and multi-purpose — cooking, hair and skin.", nutrition: { calories: 862, carbs: "0g", protein: "0g", fiber: "0g", vitC: "0mg" }, tags: ["Virgin", "Kerala Traditional", "Multi-purpose"], reviews: [{ user: "Reshma N.", rating: 5, text: "Authentic Kerala coconut oil! Best for Kerala food." }] },
  { id: 61, name: "Cold Pressed Coconut Oil", nameHi: "नारियल तेल (कोल्ड प्रेस्ड)", price: 400, unit: "500ml", farmerId: 11, farmer: "Devi Prasad", location: "Coorg", category: "Oils", emoji: "💎", stock: 30, badge: "Premium", desc: "Extra virgin cold-pressed coconut oil retaining 100% nutrients, lauric acid and medium-chain triglycerides (MCTs).", nutrition: { calories: 892, carbs: "0g", protein: "0g", fiber: "0g", vitC: "0mg" }, tags: ["Extra Virgin", "MCT Rich", "Cold Pressed"], reviews: [{ user: "Nutritionist", rating: 5, text: "Best coconut oil quality I've found! Used daily." }] },
  { id: 62, name: "Groundnut Oil", nameHi: "मूंगफली का तेल", price: 220, unit: "litre", farmerId: 12, farmer: "Lakshmi Reddy", location: "Guntur", category: "Oils", emoji: "🫙", stock: 50, badge: null, desc: "Cold-pressed groundnut (peanut) oil from Andhra Pradesh. High smoke point, rich nutty flavour. Perfect for deep frying.", nutrition: { calories: 884, carbs: "0g", protein: "0g", fiber: "0g", vitC: "0mg" }, tags: ["Cold Pressed", "High Smoke Point", "Nutty Flavour"], reviews: [{ user: "Chef Suresh", rating: 5, text: "Best groundnut oil! Perfect for South Indian cooking." }] },
  { id: 63, name: "Sesame Oil (Til)", nameHi: "तिल का तेल", price: 350, unit: "litre", farmerId: 12, farmer: "Lakshmi Reddy", location: "Guntur", category: "Oils", emoji: "🫙", stock: 40, badge: "Premium", desc: "Cold-pressed sesame (gingelly) oil from Andhra. Rich nutty aroma, high in antioxidants. Used in South Indian tadka and Ayurveda.", nutrition: { calories: 884, carbs: "0g", protein: "0g", fiber: "0g", vitC: "0mg" }, tags: ["Cold Pressed", "Antioxidant Rich", "Ayurvedic"], reviews: [{ user: "Ayurveda Practitioner", rating: 5, text: "Pure sesame oil — great for cooking and oil pulling." }] },
  { id: 64, name: "Sunflower Oil", nameHi: "सूरजमुखी तेल", price: 160, unit: "litre", farmerId: 12, farmer: "Lakshmi Reddy", location: "Guntur", category: "Oils", emoji: "🌻", stock: 70, badge: null, desc: "Light, refined sunflower oil for everyday cooking. Low saturated fat, mild flavour. Ideal for baking and light frying.", nutrition: { calories: 884, carbs: "0g", protein: "0g", fiber: "0g", vitC: "0mg" }, tags: ["Light", "Low Saturated Fat", "Everyday Use"], reviews: [{ user: "Meena S.", rating: 4, text: "Light and neutral flavour. Perfect for baking." }] },
  { id: 65, name: "Rice Bran Oil", nameHi: "राइस ब्रान ऑयल", price: 200, unit: "litre", farmerId: 12, farmer: "Lakshmi Reddy", location: "Guntur", category: "Oils", emoji: "🫙", stock: 45, badge: "Heart Healthy", desc: "Premium rice bran oil rich in Vitamin E and oryzanol. The heart-healthy cooking oil recommended by nutritionists.", nutrition: { calories: 884, carbs: "0g", protein: "0g", fiber: "0g", vitC: "0mg" }, tags: ["Heart Healthy", "Vitamin E", "High Smoke Point"], reviews: [{ user: "Cardiologist Rec.", rating: 5, text: "Recommended by my doctor! Great quality." }] },
  { id: 66, name: "Safflower Oil (Kardai)", nameHi: "कार्डी तेल", price: 300, unit: "litre", farmerId: 12, farmer: "Lakshmi Reddy", location: "Guntur", category: "Oils", emoji: "🌸", stock: 30, badge: "Rare", desc: "Traditional safflower (kardai) oil from Andhra Pradesh. High in linoleic acid and Vitamin E. A rare, health-giving oil.", nutrition: { calories: 884, carbs: "0g", protein: "0g", fiber: "0g", vitC: "0mg" }, tags: ["Rare Oil", "High Linoleic Acid", "Traditional"], reviews: [{ user: "Foodie Ramesh", rating: 5, text: "So rare to find this oil! Authentic Karnataka flavour." }] },
];

// Build guide compatibility data: matches the suggested Supabase fields while keeping this static prototype working.
const freeImageByCategory = {
  Vegetables: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
  "Leafy Greens": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  Fruits: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=80",
  Spices: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80",
  Oils: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80",
};

const farmerImageById = {
  1: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=700&q=80",
  2: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=700&q=80",
  3: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=700&q=80",
  4: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=700&q=80",
  5: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=700&q=80",
  6: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=700&q=80",
  7: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=700&q=80",
  8: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=700&q=80",
  9: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=700&q=80",
  10: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=700&q=80",
  11: "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=700&q=80",
  12: "https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=700&q=80",
};

const districtByVillage = {
  Nashik: "Nashik",
  Amritsar: "Amritsar",
  Coimbatore: "Coimbatore",
  Jaipur: "Jaipur",
  Thrissur: "Thrissur",
  Murshidabad: "Murshidabad",
  Agra: "Agra",
  Indore: "Indore",
  Vijayawada: "NTR",
  Lucknow: "Lucknow",
  Coorg: "Kodagu",
  Guntur: "Guntur",
};

function productImageSlug(name) {
  return name
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "product";
}

farmers.forEach((farmer) => {
  farmer.district = farmer.district || districtByVillage[farmer.village] || farmer.village;
  farmer.locationLabel = `${farmer.village}, ${farmer.district}, ${farmer.state}`;
  farmer.image_url = farmer.image_url || farmerImageById[farmer.id] || farmerImageById[1];
});

products.forEach((product) => {
  const farmer = farmers.find((item) => item.id === product.farmerId);
  const localImageSlug = productImageSlug(product.name);
  const localPhotoPath = `assets/product-images/${localImageSlug}.jpg`;
  const localFallbackPath = `assets/product-images/${localImageSlug}.png`;
  product.farmer_id = product.farmer_id || product.farmerId;
  product.price_per_kg = product.price_per_kg || product.price;
  product.quantity = product.quantity || product.stock;
  product.image_url = localPhotoPath;
  product.imageData = localPhotoPath;
  product.image_fallback_url = localFallbackPath;
  product.district = product.district || farmer?.district || product.location;
  product.state = product.state || farmer?.state || "India";
});

const databaseTables = {
  farmers: ["id", "name", "phone", "village", "district", "state"],
  products: ["id", "farmer_id", "name", "price_per_kg", "quantity", "image_url"],
  orders: ["id", "customer_name", "phone", "address", "total", "status"],
  order_items: ["id", "order_id", "product_id", "quantity", "price"],
};

// ─── MARKET PRICES ─────────────────────────────────────────────────────────────
function getDailyMarketPrices() {
  const today = new Date().getDate();
  const base = [
    { name: "Tomato", basePrice: 28, unit: "kg" },
    { name: "Onion", basePrice: 22, unit: "kg" },
    { name: "Potato", basePrice: 20, unit: "kg" },
    { name: "Cauliflower", basePrice: 32, unit: "pc" },
    { name: "Spinach", basePrice: 18, unit: "bunch" },
    { name: "Coriander", basePrice: 12, unit: "bunch" },
    { name: "Banana", basePrice: 38, unit: "doz" },
    { name: "Mango", basePrice: 75, unit: "kg" },
    { name: "Turmeric", basePrice: 115, unit: "kg" },
    { name: "Black Pepper", basePrice: 175, unit: "100g" },
    { name: "Mustard Oil", basePrice: 215, unit: "L" },
    { name: "Garlic", basePrice: 145, unit: "kg" },
    { name: "Ginger", basePrice: 95, unit: "kg" },
    { name: "Green Chilli", basePrice: 38, unit: "kg" },
    { name: "Coconut Oil", basePrice: 275, unit: "L" },
    { name: "Groundnut Oil", basePrice: 218, unit: "L" },
    { name: "Guava", basePrice: 48, unit: "kg" },
    { name: "Pomegranate", basePrice: 118, unit: "kg" },
    { name: "Cardamom", basePrice: 295, unit: "50g" },
    { name: "Cumin", basePrice: 198, unit: "100g" },
  ];
  return base.map(item => {
    const seed = (today * 17 + item.name.charCodeAt(0) * 7) % 15;
    const variation = seed - 7;
    const price = Math.max(5, item.basePrice + variation);
    const prevPrice = item.basePrice;
    const trend = price > prevPrice ? "▲" : price < prevPrice ? "▼" : "—";
    const trendColor = price > prevPrice ? "#ff6b6b" : price < prevPrice ? "#52b788" : "#aaa";
    return { ...item, price, trend, trendColor };
  });
}

function parseMandiPrice(value) {
  const price = Number(String(value || "").replace(/,/g, ""));
  return Number.isFinite(price) ? price : 0;
}

function buildMandiApiUrl(commodity) {
  const params = new URLSearchParams({
    "api-key": MANDI_API_KEY,
    format: "json",
    limit: "1",
    "filters[commodity]": commodity,
  });
  return `https://api.data.gov.in/resource/${MANDI_RESOURCE_ID}?${params.toString()}`;
}

async function fetchMandiCommodityPrice(commodity) {
  const response = await fetch(buildMandiApiUrl(commodity));
  if (!response.ok) throw new Error(`Mandi API failed for ${commodity}`);
  const data = await response.json();
  const record = data.records?.[0];
  if (!record) return null;
  const modalPerQuintal = parseMandiPrice(record.modal_price);
  if (!modalPerQuintal) return null;
  return {
    name: commodity,
    price: Math.round(modalPerQuintal / 100),
    unit: "kg",
    mandiPrice: modalPerQuintal,
    minPrice: parseMandiPrice(record.min_price),
    maxPrice: parseMandiPrice(record.max_price),
    market: record.market,
    district: record.district,
    state: record.state,
    arrivalDate: record.arrival_date,
    trend: "LIVE",
    trendColor: "#52b788",
  };
}

async function getLiveMandiPrices() {
  const requests = MANDI_COMMODITIES.map((commodity) =>
    fetchMandiCommodityPrice(commodity).catch(() => null)
  );
  const prices = (await Promise.all(requests)).filter(Boolean);
  if (!prices.length) throw new Error("No live mandi prices available");
  return prices;
}

// ─── CATEGORIES ───────────────────────────────────────────────────────────────
const categories = ["All", "Vegetables", "Leafy Greens", "Fruits", "Spices", "Oils"];

const badgeColors = {
  "Bestseller":   { bg: "#e76f51", color: "white" },
  "Seasonal":     { bg: "#2d6a4f", color: "white" },
  "Premium":      { bg: "#7c5c47", color: "white" },
  "Bulk Deal":    { bg: "#f4a261", color: "#3d2b1f" },
  "Limited":      { bg: "#c9184a", color: "white" },
  "Regional":     { bg: "#4361ee", color: "white" },
  "Cold Pressed": { bg: "#5e60ce", color: "white" },
  "Superfood":    { bg: "#0d9373", color: "white" },
  "Medicinal":    { bg: "#7209b7", color: "white" },
  "Hot!":         { bg: "#d62828", color: "white" },
  "Essential":    { bg: "#e07a5f", color: "white" },
  "Summer Hit":   { bg: "#3a86ff", color: "white" },
  "Heart Healthy":{ bg: "#e84393", color: "white" },
  "Rare":         { bg: "#9c6b30", color: "white" },
  "Digestive":    { bg: "#5d8a3c", color: "white" },
};

// ─── STATE ────────────────────────────────────────────────────────────────────
let cart = [];
let wishlist = [];
let recentlyViewed = [];
let currentPage = "home";
let currentFarmerId = null;
let activeCat = "All";
let activeFarmerFilter = "all";
let currentProductModal = null;
let modalQty = 1;
let toastTimer = null;
let authMode = "login";
let loginTab = "login";
let loginType = "customer";
let nearMeActive = false;
let nearMeCoords = null;
let productSearchQuery = "";
const MANDI_RESOURCE_ID = "9ef84268-d588-465a-a308-a864a43d0070";
const MANDI_API_KEY = "579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b";
const MANDI_COMMODITIES = [
  "Tomato", "Onion", "Potato", "Cauliflower", "Spinach", "Coriander",
  "Banana", "Mango", "Turmeric", "Black Pepper", "Garlic", "Ginger",
  "Green Chilli", "Guava", "Pomegranate", "Cardamom", "Cumin"
];
const STORAGE_KEYS = {
  users: "farmdirectUsers",
  currentUser: "farmdirectCurrentUser",
  isLoggedIn: "farmdirectIsLoggedIn",
  latestOrder: "farmdirectLatestOrder",
  language: "farmdirectLanguage",
};

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function starsHTML(rating, size = 13) {
  return [1,2,3,4,5].map(i =>
    `<svg viewBox="0 0 24 24" fill="${i <= Math.round(rating) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" width="${size}" height="${size}" style="color:var(--yd)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
  ).join('');
}

function badgeHTML(label) {
  if (!label) return '';
  const s = badgeColors[label] || { bg: "#aaa", color: "white" };
  return `<span class="prd-badge" style="background:${s.bg};color:${s.color}">${label}</span>`;
}

function farmerAvatarHTML(farmer, className = "") {
  const src = farmer?.profileImage || farmer?.image_url || (farmer?.img?.startsWith?.("data:") ? farmer.img : "");
  if (src) {
    return `<img class="${className}" src="${src}" alt="${farmer.name}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit" loading="lazy" />`;
  }
  return farmer?.img || "👨‍🌾";
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerHTML = `✓ ${msg}`;
  t.style.display = 'flex';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.style.display = 'none'; }, 2400);
}

function cartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }
function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }
function inCart(id) { return cart.some(i => i.id === id); }
function inWishlist(id) { return wishlist.some(i => i.id === id); }

function readJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function normalizePhone(phone = "") {
  return phone.replace(/\D/g, "");
}

function getCurrentUser() {
  return readJSON(STORAGE_KEYS.currentUser, null);
}

function requireLoginForCheckout(message = 'Please login to continue to checkout') {
  const user = getCurrentUser();
  if (user) return user;
  showToast(message);
  showPage('login');
  return null;
}

function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function updateNavBadges() {
  const count = cartCount();
  const badge = document.getElementById('cartBadge');
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
  const wlCount = document.getElementById('wlCount');
  wlCount.textContent = wishlist.length;
  wlCount.style.display = wishlist.length > 0 ? 'inline' : 'none';
  const wlBtn = document.getElementById('wishlistBtn');
  wlBtn.classList.toggle('on', wishlist.length > 0);
}

// ─── MARKET TICKER ────────────────────────────────────────────────────────────
function renderMarketTicker() {
  const ticker = document.getElementById('marketTicker');
  if (!ticker) return;
  const prices = getDailyMarketPrices();
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  const items = prices.map(p =>
    `<span class="tick-item">
      <span class="tick-name">${p.name}</span>
      <span class="tick-price">₹${p.price}/${p.unit}</span>
      <span class="tick-trend" style="color:${p.trendColor}">${p.trend}</span>
    </span><span class="tick-sep">·</span>`
  ).join('');
  ticker.innerHTML = `
    <div class="tick-label">📊 Today's Market Price (${today})</div>
    <div class="tick-scroll-wrap">
      <div class="tick-scroll">${items}${items}</div>
    </div>
  `;
}

// ─── NEAR ME ──────────────────────────────────────────────────────────────────
async function renderMarketTicker() {
  const ticker = document.getElementById('marketTicker');
  if (!ticker) return;

  ticker.innerHTML = `
    <div class="tick-label">Fetching Live Mandi Prices...</div>
    <div class="tick-scroll-wrap">
      <div class="tick-scroll"><span class="tick-item"><span class="tick-name">Source: AGMARKNET via data.gov.in</span></span></div>
    </div>
  `;

  let prices;
  let label;
  let isLive = true;
  try {
    prices = await getLiveMandiPrices();
    const latestDate = prices.find((p) => p.arrivalDate)?.arrivalDate || new Date().toLocaleDateString('en-IN');
    label = `Live Mandi Modal Price (${latestDate})`;
  } catch (error) {
    prices = getDailyMarketPrices();
    const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    label = `Demo Prices - Live Source Unavailable (${today})`;
    isLive = false;
  }

  const items = prices.map(p =>
    `<span class="tick-item" title="${isLive ? `${p.market || 'Mandi'}, ${p.district || ''}, ${p.state || ''} - modal Rs.${p.mandiPrice}/quintal` : 'Demo fallback price'}">
      <span class="tick-name">${p.name}</span>
      <span class="tick-price">Rs.${p.price}/${p.unit}</span>
      <span class="tick-trend" style="color:${p.trendColor}">${p.trend}</span>
    </span><span class="tick-sep">.</span>`
  ).join('');

  ticker.innerHTML = `
    <div class="tick-label ${isLive ? 'live' : 'demo'}">${label}</div>
    <div class="tick-scroll-wrap">
      <div class="tick-scroll">${items}${items}</div>
    </div>
  `;
}

function toggleNearMe() {
  const btn = document.getElementById('nearMeBtn');
  if (nearMeActive) {
    nearMeActive = false;
    nearMeCoords = null;
    btn.classList.remove('on');
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg> Near Me`;
    renderProducts();
    return;
  }
  btn.textContent = '📡 Locating...';
  if (!navigator.geolocation) {
    showToast('Geolocation not supported by your browser');
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg> Near Me`;
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      nearMeCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      nearMeActive = true;
      btn.classList.add('on');
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" width="14" height="14"><circle cx="12" cy="12" r="5"/></svg> Near Me ✓`;
      renderProducts();
      showToast('Showing products from nearby farmers! 📍');
    },
    () => {
      showToast('Could not get location. Please allow location access.');
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg> Near Me`;
    }
  );
}

// ─── CART ─────────────────────────────────────────────────────────────────────
function addToCart(productId, qty = 1) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(i => i.id === productId);
  if (existing) { existing.qty += qty; } else { cart.push({ ...product, qty }); }
  updateNavBadges();
  if (currentPage === 'cart') renderCartPage();
  renderFeaturedGrid();
  renderProducts();
}

function buyNow(productId, qty = 1) {
  addToCart(productId, qty);
  showToast(`${products.find(p=>p.id===productId).name} — Proceeding to checkout!`);
  setTimeout(() => showPage('checkout'), 400);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateNavBadges();
  renderCartPage();
}

function updateQty(id, qty) {
  if (qty <= 0) { removeFromCart(id); return; }
  const item = cart.find(i => i.id === id);
  if (item) item.qty = qty;
  updateNavBadges();
  renderCartPage();
}

// ─── WISHLIST ─────────────────────────────────────────────────────────────────
function toggleWishlist(productId) {
  const product = products.find(p => p.id === productId);
  const was = inWishlist(productId);
  if (was) { wishlist = wishlist.filter(i => i.id !== productId); }
  else { wishlist.push(product); }
  updateNavBadges();
  showToast(was ? "Removed from wishlist" : `${product.name} wishlisted! ❤️`);
  renderWishlistPanel();
  renderFeaturedGrid();
  renderProducts();
  if (currentProductModal) renderModal(currentProductModal);
}

function toggleWishlistPanel() {
  const panel = document.getElementById('wishlistPanel');
  const isOpen = panel.style.display !== 'none';
  panel.style.display = isOpen ? 'none' : 'block';
  if (!isOpen) renderWishlistPanel();
}

function renderWishlistPanel() {
  const body = document.getElementById('wishlistBody');
  if (!body) return;
  if (wishlist.length === 0) {
    body.innerHTML = `<div class="empty-p"><div style="font-size:3.5rem">❤️</div><p style="font-weight:600">Your wishlist is empty</p><p style="font-size:.83rem">Tap the heart on any product to save it</p></div>`;
    return;
  }
  body.innerHTML = wishlist.map(item => `
    <div class="wl-item">
      <div class="wl-em" onclick="openModal(${item.id});toggleWishlistPanel()">${item.emoji}</div>
      <div class="wl-info"><div class="wl-nm">${item.name}</div><div class="wl-pr">₹${item.price}/${item.unit}</div></div>
      <div style="display:flex;flex-direction:column;gap:5px;align-items:flex-end">
        <button class="wl-add" onclick="addToCart(${item.id});showToast('${item.name} added to cart!')">Add to Cart</button>
        <button style="background:none;border:none;cursor:pointer;color:#e74c3c;font-size:.74rem" onclick="toggleWishlist(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
function productCardHTML(p) {
  const avgRating = p.reviews?.length ? p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length : null;
  const wishlisted = inWishlist(p.id);
  const cartAdded = inCart(p.id);
  const farmer = farmers.find(f => f.id === p.farmerId);
  return `
    <div class="prd-card">
      ${badgeHTML(p.badge)}
      <div class="prd-img-wrap" onclick="openModal(${p.id})">
        <div class="prd-img">${p.emoji}</div>
        <div class="prd-overlay">🔍 View Details</div>
        <button class="prd-wish${wishlisted ? ' on' : ''}" onclick="event.stopPropagation();toggleWishlist(${p.id})">
          <svg viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" width="17" height="17" style="color:${wishlisted ? '#e74c3c' : 'currentColor'}"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
      <div class="prd-body">
        <div class="prd-name" onclick="openModal(${p.id})">${p.name}</div>
        <div class="prd-hi">${p.nameHi} · ${p.category}</div>
        ${avgRating ? `<div class="prd-stars">${starsHTML(avgRating, 11)}<span>(${p.reviews.length})</span></div>` : ''}
        <div class="prd-fm">📍 ${p.farmer} · ${p.location}</div>
        ${farmer?.phone ? `<div class="prd-phone"><span>📞</span> <a href="tel:${farmer.phone}" onclick="event.stopPropagation()">${farmer.phone}</a></div>` : ''}
        <div class="prd-pr-row">
          <div class="prd-pr">₹${p.price} <span class="prd-un">/${p.unit}</span></div>
        </div>
        ${cartAdded
          ? `<div class="card-btns"><div class="added-btn" style="flex:1">✓ In Cart</div><button class="buy-now-btn" onclick="buyNow(${p.id})">Buy Now</button></div>`
          : `<div class="card-btns"><button class="add-btn" onclick="addToCart(${p.id});showToast('${p.name} added!')">+ Add to Cart</button><button class="buy-now-btn" onclick="buyNow(${p.id})">Buy Now</button></div>`
        }
      </div>
    </div>
  `;
}

// ─── MODAL ────────────────────────────────────────────────────────────────────
function openModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  currentProductModal = productId;
  modalQty = 1;
  recentlyViewed = [product, ...recentlyViewed.filter(p => p.id !== productId)].slice(0, 6);
  renderRecentlyViewed();
  renderModal(product);
  document.getElementById('productModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function renderModal(product) {
  if (typeof product === 'number') product = products.find(p => p.id === product);
  const farmer = farmers.find(f => f.id === product.farmerId);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const stockPct = Math.min(100, (product.stock / 300) * 100);
  const wishlisted = inWishlist(product.id);
  const avgRating = product.reviews?.length ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length : null;
  const cartAdded = inCart(product.id);

  document.getElementById('modalContent').innerHTML = `
    <button class="m-close" onclick="closeModal()">✕</button>
    <div class="m-hero">
      <span class="m-em">${product.emoji}</span>
      <div class="m-tags">${product.tags.map(t => `<span class="m-tag">${t}</span>`).join('')}</div>
    </div>
    <div class="m-body">
      <div class="m-hdr">
        <div>
          <h2 class="m-title">${product.name}</h2>
          <div class="m-hi">${product.nameHi} · ${product.category}</div>
        </div>
        <div style="display:flex;gap:7px">
          <button class="m-wbtn${wishlisted ? ' on' : ''}" onclick="toggleWishlist(${product.id})" id="modalWishBtn">
            <svg viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" width="17" height="17" style="color:${wishlisted ? '#e74c3c' : 'currentColor'}"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <button class="m-sbtn" onclick="showToast('Link copied! 🔗')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          </button>
        </div>
      </div>

      <div class="m-pr-row">
        <span class="m-pr">₹${product.price}</span>
        <span class="m-un">per ${product.unit}</span>
        ${product.badge ? badgeHTML(product.badge) : ''}
        ${cartAdded ? '<span class="m-incart">✓ In Cart</span>' : ''}
      </div>

      ${avgRating ? `<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">${starsHTML(avgRating)}<span style="font-size:.8rem;color:var(--bl)">${avgRating.toFixed(1)} · ${product.reviews.length} reviews</span></div>` : ''}

      <div class="stock-wrap">
        <div class="stock-lbl"><span>Available stock</span><span style="font-weight:600;color:${stockPct < 30 ? '#e74c3c' : 'var(--g)'}">${product.stock} ${product.unit}s</span></div>
        <div class="stock-bar"><div class="stock-fill" style="width:${stockPct}%;background:${stockPct < 30 ? '#e74c3c' : 'var(--gl)'}"></div></div>
      </div>

      <p class="m-desc">${product.desc}</p>

      ${farmer ? `
        <div class="m-farm" onclick="closeModal();showFarmerProfile(${farmer.id})">
          <div class="m-farm-av">${farmerAvatarHTML(farmer)}</div>
          <div style="flex:1">
            <div class="m-farm-nm">${farmer.name}</div>
            <div class="m-farm-lc">📍 ${farmer.village}, ${farmer.state}</div>
            <div class="m-farm-phone">📞 <a href="tel:${farmer.phone}" onclick="event.stopPropagation()" style="color:var(--gm);font-weight:600">${farmer.phone}</a></div>
          </div>
          <div class="m-farm-rt">⭐ ${farmer.rating} <span style="font-weight:400;color:var(--bl);font-size:.76rem">(${farmer.reviews})</span></div>
        </div>
      ` : ''}

      <div class="m-sec">🥗 Nutrition (per 100g)</div>
      <div class="nut-grid">
        ${Object.entries(product.nutrition).map(([k, v]) => `
          <div class="nut-c">
            <div class="nut-v">${v}</div>
            <div class="nut-l">${k === 'vitC' ? 'Vit C' : k}</div>
          </div>
        `).join('')}
      </div>

      <div class="qty-row">
        <div class="qty-big">
          <button onclick="changeModalQty(-1)">−</button>
          <span id="modalQtyDisplay">${modalQty}</span>
          <button onclick="changeModalQty(1)">+</button>
        </div>
      </div>
      <div class="modal-action-btns">
        <button class="m-add" id="modalAddBtn" onclick="modalAddToCart(${product.id})">
          🛒 Add to Cart — ₹${product.price * modalQty}
        </button>
        <button class="m-buy-now" id="modalBuyNowBtn" onclick="modalBuyNow(${product.id})">
          ⚡ Buy Now
        </button>
      </div>

      ${product.reviews?.length > 0 ? `
        <div class="m-sec">⭐ Customer Reviews (${product.reviews.length})</div>
        <div class="revs">
          ${product.reviews.map(r => `
            <div class="rev">
              <div class="rev-hd">
                <span class="rev-u">👤 ${r.user}</span>
                <div class="rev-stars">${starsHTML(r.rating, 12)}</div>
              </div>
              <p class="rev-t">"${r.text}"</p>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${related.length > 0 ? `
        <div class="m-sec">🛒 More ${product.category}</div>
        <div class="rel-grid">
          ${related.map(p => `
            <div class="rel-c" onclick="openModal(${p.id})">
              <span class="rel-em">${p.emoji}</span>
              <div class="rel-nm">${p.name}</div>
              <div class="rel-pr">₹${p.price}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function changeModalQty(delta) {
  const product = products.find(p => p.id === currentProductModal);
  modalQty = Math.max(1, Math.min(product.stock, modalQty + delta));
  document.getElementById('modalQtyDisplay').textContent = modalQty;
  document.getElementById('modalAddBtn').textContent = `🛒 Add to Cart — ₹${product.price * modalQty}`;
}

function modalAddToCart(productId) {
  addToCart(productId, modalQty);
  showToast(`${products.find(p => p.id === productId).name} ×${modalQty} added to cart!`);
  const btn = document.getElementById('modalAddBtn');
  btn.textContent = '✓ Added!';
  btn.classList.add('added');
  setTimeout(() => {
    if (btn) {
      const p = products.find(x => x.id === productId);
      btn.textContent = `🛒 Add to Cart — ₹${p.price * modalQty}`;
      btn.classList.remove('added');
    }
  }, 2000);
}

function modalBuyNow(productId) {
  addToCart(productId, modalQty);
  closeModal();
  showToast('Proceeding to checkout!');
  setTimeout(() => showPage('checkout'), 300);
}

function closeModal() {
  document.getElementById('productModal').style.display = 'none';
  document.body.style.overflow = '';
  currentProductModal = null;
}

function handleModalOverlayClick(e) {
  if (e.target === document.getElementById('productModal')) closeModal();
}

// ─── RECENTLY VIEWED ──────────────────────────────────────────────────────────
function renderRecentlyViewed() {
  const bar = document.getElementById('recentlyViewedBar');
  const items = document.getElementById('recentlyViewedItems');
  if (recentlyViewed.length === 0) { bar.style.display = 'none'; return; }
  bar.style.display = 'block';
  items.innerHTML = recentlyViewed.map(p => `
    <div class="rv-chip" onclick="openModal(${p.id})">
      <div class="rv-chip-em">${p.emoji}</div>
      <div>
        <div class="rv-chip-nm">${p.name}</div>
        <div class="rv-chip-pr">₹${p.price}</div>
      </div>
    </div>
  `).join('');
}

// ─── BLINKIT-STYLE SEARCH ────────────────────────────────────────────────────
function handleSearch(val) {
  const drop = document.getElementById('searchDrop');
  if (val.trim().length < 2) { drop.classList.remove('open'); return; }
  const found = products.filter(p =>
    p.name.toLowerCase().includes(val.toLowerCase()) ||
    p.nameHi.includes(val) ||
    p.farmer.toLowerCase().includes(val.toLowerCase()) ||
    p.category.toLowerCase().includes(val.toLowerCase()) ||
    p.location.toLowerCase().includes(val.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(val.toLowerCase()))
  ).slice(0, 8);

  if (found.length === 0) {
    drop.innerHTML = `
      <div style="padding:14px 16px;text-align:center;color:var(--bl);font-size:.85rem">
        <div style="font-size:1.5rem;margin-bottom:4px">🔍</div>No results for "${val}"
      </div>`;
  } else {
    drop.innerHTML = `
      <div style="padding:8px 12px;font-size:.74rem;color:var(--bl);font-weight:600;border-bottom:1px solid var(--cd)">${found.length} results</div>
      ${found.map(p => `
        <div class="srch-row" onclick="openModal(${p.id});clearSearch()">
          <div class="srch-em">${p.emoji}</div>
          <div style="flex:1">
            <div class="srch-nm">${p.name} <span style="font-weight:400;color:var(--bl);font-size:.8rem">(${p.nameHi})</span></div>
            <div class="srch-mt">₹${p.price}/${p.unit} · ${p.farmer} · ${p.location}</div>
          </div>
          <div style="font-size:.75rem;background:var(--gp);color:var(--gd);padding:2px 7px;border-radius:100px;font-weight:600;white-space:nowrap">${p.category}</div>
        </div>
      `).join('')}
      <div class="srch-see-all" onclick="showPage('products');activeCat='All';productSearchQuery='${val}';renderProducts();clearSearch()">
        See all results for "${val}" →
      </div>`;
  }
  drop.classList.add('open');
}

function handleProductPageSearch(val) {
  productSearchQuery = val;
  renderProducts();
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  document.getElementById('searchDrop').classList.remove('open');
  document.getElementById('prodSearchInput') && (document.getElementById('prodSearchInput').value = '');
}

// ─── PAGE NAV ─────────────────────────────────────────────────────────────────
function showPage(page) {
  document.querySelectorAll('.page-view').forEach(p => p.style.display = 'none');
  document.getElementById(`page-${page}`).style.display = 'flex';
  currentPage = page;
  ['home','products','farmers','contact'].forEach(p => {
    const btn = document.getElementById(`nl-${p}`);
    if (btn) btn.classList.toggle('on', p === page);
  });
  const footer = document.getElementById('siteFooter');
  if (footer) footer.style.display = ['cart','checkout'].includes(page) ? 'none' : '';
  if (page === 'products') { renderCategoryFilter(); renderFarmerFilter(); renderProducts(); renderProductPageSearch(); }
  if (page === 'cart') renderCartPage();
  if (page === 'checkout') renderCheckoutPage();
  if (page === 'farmers') renderFarmersPage();
  if (page === 'home') { renderFeaturedGrid(); renderHomeFarmers(); }
  if (page === 'tracking') renderTrackingPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function renderFeaturedGrid() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  grid.innerHTML = products.slice(0, 8).map(p => productCardHTML(p)).join('');
}

function renderHomeFarmers() {
  const grid = document.getElementById('homeFarmersGrid');
  if (!grid) return;
  grid.innerHTML = farmers.slice(0, 6).map(f => `
    <div class="fm-card">
      <div class="fm-av">${farmerAvatarHTML(f)}</div>
      <div class="fm-nm">${f.name}</div>
      <div class="fm-lc">📍 ${f.village}, ${f.state}</div>
      <div class="fm-rt">⭐ ${f.rating} <span style="color:var(--bl);font-weight:400">(${f.reviews})</span></div>
      <div class="fm-cr">🌱 ${f.crops.split(",")[0]}…</div>
      <div class="fm-phone">📞 <a href="tel:${f.phone}">${f.phone}</a></div>
      <button class="vfm-btn" onclick="showFarmerProfile(${f.id})">View Profile</button>
    </div>
  `).join('');
}

// ─── PRODUCTS PAGE SEARCH ─────────────────────────────────────────────────────
function renderProductPageSearch() {
  const wrap = document.getElementById('prodSearchWrap');
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="prod-srch-bar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20" style="color:var(--gm);flex-shrink:0"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input id="prodSearchInput" type="text" placeholder="Search vegetables, fruits, spices, oils, farmers…" 
        oninput="handleProductPageSearch(this.value)" value="${productSearchQuery}" autocomplete="off" />
      ${productSearchQuery ? `<button class="prod-srch-clr" onclick="productSearchQuery='';document.getElementById('prodSearchInput').value='';renderProducts()">✕</button>` : ''}
    </div>
    <div class="prod-cat-chips">
      ${categories.map(c => `
        <button class="cat-chip${activeCat === c ? ' on' : ''}" onclick="setCat('${c}')">
          ${c === 'All' ? '🛒' : c === 'Vegetables' ? '🥕' : c === 'Leafy Greens' ? '🥬' : c === 'Fruits' ? '🍎' : c === 'Spices' ? '🌶️' : '🫙'} ${c}
        </button>
      `).join('')}
    </div>
  `;
}

// ─── PRODUCTS PAGE ────────────────────────────────────────────────────────────
function renderCategoryFilter() {
  const bar = document.getElementById('catFilter');
  if (!bar) return;
  bar.innerHTML = categories.map(c => `
    <button class="fbtn${activeCat === c ? ' on' : ''}" onclick="setCat('${c}')">${c}</button>
  `).join('');
}

function renderFarmerFilter() {
  const bar = document.getElementById('farmerFilter');
  if (!bar) return;
  bar.innerHTML = `<button class="fm-fbtn${activeFarmerFilter === 'all' ? ' on' : ''}" onclick="setFarmerFilter('all')">All Farmers</button>` +
    farmers.map(f => `
      <button class="fm-fbtn${activeFarmerFilter === String(f.id) ? ' on' : ''}" onclick="setFarmerFilter('${f.id}')">
        <span>${farmerAvatarHTML(f)}</span>${f.name.split(' ')[0]}
      </button>
    `).join('');
}

function setCat(cat) {
  activeCat = cat;
  renderCategoryFilter();
  renderProductPageSearch();
  renderProducts();
}

function setFarmerFilter(id) {
  activeFarmerFilter = id;
  renderFarmerFilter();
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const countEl = document.getElementById('productCount');
  if (!grid) return;

  const sort = document.getElementById('sortSelect')?.value || 'default';
  let list = products
    .filter(p => activeCat === 'All' || p.category === activeCat)
    .filter(p => activeFarmerFilter === 'all' || p.farmerId === parseInt(activeFarmerFilter))
    .filter(p => {
      if (!productSearchQuery) return true;
      const q = productSearchQuery.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.nameHi.includes(q) ||
        p.farmer.toLowerCase().includes(q) || p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
    })
    .slice()
    .sort((a, b) =>
      sort === 'price-asc' ? a.price - b.price :
      sort === 'price-desc' ? b.price - a.price :
      sort === 'rating' ? (b.reviews?.length || 0) - (a.reviews?.length || 0) : 0
    );

  // Near Me filter
  if (nearMeActive && nearMeCoords) {
    list = list
      .map(p => {
        const farmer = farmers.find(f => f.id === p.farmerId);
        const dist = farmer ? haversineDistance(nearMeCoords.lat, nearMeCoords.lng, farmer.lat, farmer.lng) : 9999;
        return { ...p, _dist: dist };
      })
      .filter(p => p._dist <= 600)
      .sort((a, b) => a._dist - b._dist);
  }

  if (countEl) {
    countEl.innerHTML = `<span style="font-weight:600;color:var(--gd)">${list.length} items</span>${nearMeActive ? ' <span style="background:var(--gp);color:var(--gd);padding:1px 8px;border-radius:100px;font-size:.72rem;font-weight:700">📍 Near Me</span>' : ''}`;
  }

  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--bl)"><div style="font-size:3rem;margin-bottom:10px">🔍</div><p style="font-weight:600">No products found</p><p style="font-size:.83rem;margin-top:5px">Try a different search or category</p></div>`;
    return;
  }
  grid.innerHTML = list.map(p => productCardHTML(p)).join('');
}

// ─── FARMERS PAGE ─────────────────────────────────────────────────────────────
function renderFarmersPage() {
  const grid = document.getElementById('farmersGrid');
  if (!grid) return;
  grid.innerHTML = farmers.map(f => `
    <div class="fm-card">
      <div class="fm-av">${farmerAvatarHTML(f)}</div>
      <div class="fm-nm">${f.name}</div>
      <div class="fm-lc">📍 ${f.village}, ${f.state}</div>
      <div class="fm-rt">⭐ ${f.rating} <span style="color:var(--bl);font-weight:400">(${f.reviews})</span></div>
      <div style="font-size:.78rem;color:var(--bl);text-align:center;line-height:1.5;margin:6px 0">${f.bio.slice(0,80)}…</div>
      <div class="fm-cr">🌱 ${f.crops}</div>
      <div class="fm-phone">📞 <a href="tel:${f.phone}">${f.phone}</a></div>
      <button class="vfm-btn" onclick="showFarmerProfile(${f.id})">View Profile & Products</button>
    </div>
  `).join('');
}

// ─── FARMER PROFILE ───────────────────────────────────────────────────────────
function showFarmerProfile(farmerId) {
  currentFarmerId = farmerId;
  const farmer = farmers.find(f => f.id === farmerId);
  if (!farmer) return;

  const hero = document.getElementById('farmerHero');
  hero.innerHTML = `
    <div class="pfinner">
      <button class="bk-btn" onclick="showPage('farmers')">← Back</button>
      <div class="pf-top">
        <div class="pf-av">${farmerAvatarHTML(farmer)}</div>
        <div>
          <h1 class="pf-nm">${farmer.name}</h1>
          <div class="pf-meta">
            <span class="pf-mi">📍 ${farmer.village}, ${farmer.state}</span>
            <span class="pf-mi">⭐ ${farmer.rating} (${farmer.reviews} reviews)</span>
            <span class="pf-mi">📅 Since ${farmer.since}</span>
            <span class="pf-mi">
              <a href="tel:${farmer.phone}" style="color:var(--y);font-weight:700">📞 ${farmer.phone}</a>
            </span>
          </div>
          <div style="margin-top:11px;display:flex;gap:7px;flex-wrap:wrap">
            ${farmer.crops.split(', ').map(c => `<span style="background:rgba(255,255,255,.15);padding:3px 11px;border-radius:100px;font-size:.78rem">${c}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  const fps = products.filter(p => p.farmerId === farmerId);
  const prods = document.getElementById('farmerProducts');
  prods.innerHTML = `
    <div class="pf-bio">${farmer.bio}</div>
    <h3 style="font-family:'Baloo 2',cursive;font-size:1.15rem;font-weight:700;color:var(--br);margin-bottom:12px">Products by ${farmer.name}</h3>
    <div class="prdgrid">${fps.map(p => productCardHTML(p)).join('')}</div>
  `;

  showPage('farmer');
}

// ─── CART PAGE ────────────────────────────────────────────────────────────────
function renderCartPage() {
  const body = document.getElementById('cartBody');
  const footer = document.getElementById('cartFooter');
  if (!body || !footer) return;

  if (cart.length === 0) {
    body.innerHTML = `<div class="empty-p"><div style="font-size:3.5rem">🛒</div><p style="font-weight:600">Your cart is empty</p><p style="font-size:.83rem">Browse fresh produce and add items</p></div>`;
    footer.innerHTML = `<button class="ck-btn" disabled>🚚 Proceed to Checkout</button>`;
    return;
  }

  body.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="ci-em">${item.emoji}</div>
      <div class="ci-info">
        <div class="ci-nm">${item.name}</div>
        <div class="ci-pr">₹${item.price}/${item.unit}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px">
        <div class="qc">
          <button class="qb" onclick="updateQty(${item.id},${item.qty - 1})">−</button>
          <span class="qn">${item.qty}</span>
          <button class="qb" onclick="updateQty(${item.id},${item.qty + 1})">+</button>
        </div>
        <div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:.92rem;color:var(--gd)">₹${item.price * item.qty}</div>
        <button style="background:none;border:none;cursor:pointer;color:#e74c3c" onclick="removeFromCart(${item.id})">🗑</button>
      </div>
    </div>
  `).join('');

  const total = cartTotal();
  footer.innerHTML = `
    ${total > 0 && total < 499 ? `<div style="background:var(--gp);border-radius:8px;padding:8px 12px;font-size:.78rem;color:var(--gd);margin-bottom:10px;font-weight:500">🚚 Add ₹${499 - total} more for free delivery!</div>` : ''}
    ${total >= 499 ? `<div style="background:var(--gp);border-radius:8px;padding:8px 12px;font-size:.78rem;color:var(--gd);margin-bottom:10px;font-weight:600">✅ Free delivery unlocked!</div>` : ''}
    <div class="ct-row"><span class="ct-lbl">Total</span><span class="ct-pr">₹${total}</span></div>
    <button class="ck-btn" onclick="showPage('checkout')">🚚 Proceed to Checkout</button>
  `;
}

// ─── CHECKOUT PAGE ────────────────────────────────────────────────────────────
function renderCheckoutPage() {
  const el = document.getElementById('checkoutContent');
  if (!el) return;
  const total = cartTotal();

  el.innerHTML = `
    <div class="ck-pg">
      <div style="max-width:900px;margin:0 auto">
        <button class="bk-btn" style="background:var(--gp);color:var(--gd);margin-bottom:18px" onclick="showPage('cart')">← Back to Cart</button>
        <div class="ck-inner">
          <div class="ck-card">
            <div class="ck-ct">Delivery Details</div>
            <div class="fg"><label class="fl">Full Name</label><input class="fi" type="text" id="ck-name" placeholder="Full Name" /></div>
            <div class="fg"><label class="fl">Phone Number</label><input class="fi" type="tel" id="ck-phone" placeholder="Phone Number" /></div>
            <div class="fg"><label class="fl">Delivery Address</label><input class="fi" type="text" id="ck-address" placeholder="Delivery Address" /></div>
            <div class="fg"><label class="fl">City</label><input class="fi" type="text" id="ck-city" placeholder="City" /></div>
            <div class="fg"><label class="fl">Pincode</label><input class="fi" type="text" id="ck-pincode" placeholder="Pincode" /></div>
          </div>
          <div class="ck-card">
            <div class="ck-ct">Order Summary</div>
            ${cart.map(item => `<div class="os-row"><span>${item.emoji} ${item.name} ×${item.qty}</span><span style="font-weight:600">₹${item.price * item.qty}</span></div>`).join('')}
            <div class="os-row"><span style="color:var(--bl)">Delivery</span><span style="font-weight:600;color:${total >= 499 ? 'var(--g)' : 'var(--br)'}">${total >= 499 ? 'FREE' : '₹49'}</span></div>
            <div class="os-tot"><span>Total</span><span class="os-pr">₹${total >= 499 ? total : total + 49}</span></div>
            <div style="margin-top:8px;font-size:.74rem;color:var(--bl);background:var(--gp);padding:9px 12px;border-radius:8px">🚚 ${total >= 499 ? 'Free delivery unlocked! ✅' : `Add ₹${499 - total} more for free delivery`}</div>
            <button class="ck-btn" style="margin-top:16px" onclick="placeOrder()">✓ Place Order</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function placeOrder() {
  const name = document.getElementById('ck-name')?.value.trim();
  const phone = document.getElementById('ck-phone')?.value.trim();
  const address = document.getElementById('ck-address')?.value.trim();
  const city = document.getElementById('ck-city')?.value.trim() || 'Your location';
  const pincode = document.getElementById('ck-pincode')?.value.trim();
  const phoneDigits = normalizePhone(phone);
  if (!name || !phone || !address || !pincode) { showToast('Please fill in all required delivery fields'); return; }
  if (phoneDigits.length < 10) { showToast('Please enter a valid phone number'); return; }

  const subtotal = cartTotal();
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryFee;
  const items = cart.reduce((sum, item) => sum + item.qty, 0);
  const oid = 'FD' + Math.floor(100000 + Math.random() * 900000);

  writeJSON(STORAGE_KEYS.latestOrder, {
    id: oid,
    name,
    phone,
    address,
    city,
    pincode,
    items: cart.map(item => ({ ...item })),
    itemCount: items,
    subtotal,
    deliveryFee,
    total,
    placedAt: new Date().toISOString(),
  });

  cart = [];
  updateNavBadges();

  const el = document.getElementById('checkoutContent');
  el.innerHTML = `
    <div class="suc-pg">
      <div class="suc-card">
        <div class="suc-ic">🎉</div>
        <div class="suc-tt">Order Placed!</div>
        <p class="suc-ms">Your fresh produce is on its way. The farmer has been notified and will dispatch within 24 hours.</p>
        <div class="suc-det">
          <div class="suc-dr"><span style="color:var(--bl)">Order ID</span><span>${oid}</span></div>
          <div class="suc-dr"><span style="color:var(--bl)">Items</span><span>${items} item${items > 1 ? 's' : ''}</span></div>
          <div class="suc-dr"><span style="color:var(--bl)">Deliver to</span><span>${city}, ${pincode}</span></div>
          <div class="suc-dr"><span style="color:var(--bl)">ETA</span><span>24-48 hours</span></div>
          <div class="suc-dr"><span style="color:var(--bl)">Total Paid</span><span>₹${total}</span></div>
        </div>
        <div class="suc-acts">
          <button class="ck-btn" style="flex:1" onclick="showPage('tracking')">📦 Track Order</button>
          <button class="ck-btn" style="flex:1;background:var(--cr);color:var(--gd);border:2px solid var(--gp)" onclick="showPage('home')">🌿 Home</button>
        </div>
      </div>
    </div>
  `;
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function submitContact() {
  document.getElementById('contactForm').innerHTML = `
    <div style="text-align:center;padding:28px 0;color:var(--g)">
      <div style="font-size:3rem;margin-bottom:9px">✅</div>
      <div style="font-weight:700">Message sent!</div>
      <div style="font-size:.83rem;color:var(--bl);margin-top:5px">We'll reply within 24 hours.</div>
    </div>
  `;
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
function switchTab(mode) {
  authMode = mode;

  const loginBtn = document.getElementById("tabLogin");
  const signupBtn = document.getElementById("tabSignup");

  const nameField = document.getElementById("nameField");
  const userTypeRow = document.getElementById("userTypeRow");
  const villageField = document.getElementById("villageField");

  if (mode === "signup") {
    signupBtn.classList.add("on");
    loginBtn.classList.remove("on");

    nameField.style.display = "block";
    userTypeRow.style.display = "block";
    villageField.style.display = "block";

    document.getElementById("loginBtn").innerText = "Register →";
  } else {
    loginBtn.classList.add("on");
    signupBtn.classList.remove("on");

    nameField.style.display = "none";
    userTypeRow.style.display = "none";
    villageField.style.display = "none";

    document.getElementById("loginBtn").innerText = "Sign In →";
  }
}

function switchType(type) {
  loginType = type;
  document.getElementById('typeCust').classList.toggle('on', type === 'customer');
  document.getElementById('typeFarm').classList.toggle('on', type === 'farmer');
  document.getElementById('loginBtn').textContent = type === 'farmer' ? 'Create Farmer Account →' : 'Create Customer Account →';
  updateVillageField();
  updateEmailField();
}

function updateVillageField() { document.getElementById('villageField').style.display = (loginTab === 'signup' && loginType === 'farmer') ? 'block' : 'none'; }
function updateEmailField() { document.getElementById('emailField').style.display = (loginType !== 'farmer') ? 'block' : 'none'; }

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ─── INIT ─────────────────────────────────────────────────────────────────────
renderMarketTicker();
renderFeaturedGrid();
renderHomeFarmers();
let isSignup = false;

// Toggle tabs
function switchTab(type) {
  if (type === 'signup') {
    isSignup = true;
    document.getElementById("nameField").style.display = "block";
  } else {
    isSignup = false;
    document.getElementById("nameField").style.display = "none";
  }
}

// MAIN AUTH FUNCTION
function handleAuth() {
  const name = document.getElementById("loginName").value;
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (isSignup) {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    const userExists = users.find(u => u.email === email);
    if (userExists) {
      alert("User already exists");
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful! Please login.");
    switchTab('login');

  } else {
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      alert("Login successful!");
      showPage('home');
      showUser();
    } else {
      alert("Invalid credentials");
    }
  }
}

// SHOW USER
function showUser() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (user) {
    document.getElementById("userGreeting").innerText = "Hi, " + user.name;
    document.getElementById("logoutBtn").style.display = "inline-block";
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("currentUser");
  location.reload();
}

// Run on load
showUser();
// ================= AUTH SYSTEM =================

// Handle Login / Signup
function handleAuth() {
  const name = document.getElementById("loginName")?.value;
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    showToast("Please fill all fields");
    return;
  }

  const isSignup = authMode === "signup";

  if (isSignup) {
    // REGISTER
    if (!name) {
      showToast("Please enter your name");
      return;
    }

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("isLoggedIn", "true");

    showUserUI(name);
    showToast("Registered successfully 🎉");
    showPage("home");

  } else {
    // LOGIN
    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.password === password) {
      localStorage.setItem("isLoggedIn", "true");

      showUserUI(user.name);
      showToast("Login successful ✅");
      showPage("home");
    } else {
      showToast("Invalid email or password ❌");
    }
  }
}


// Show user in navbar
function showUserUI(name) {
  document.getElementById("userGreeting").innerText = "Hi, " + name;
  document.getElementById("logoutBtn").style.display = "inline-block";
}


// Logout function
function logout() {
  localStorage.removeItem("isLoggedIn");

  document.getElementById("userGreeting").innerText = "";
  document.getElementById("logoutBtn").style.display = "none";

  showToast("Logged out 👋");
  showPage("home");
}


// Auto login on refresh
window.addEventListener("load", function () {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const user = JSON.parse(localStorage.getItem("user"));

  if (isLoggedIn && user) {
    showUserUI(user.name);
  }
});
function showToast(msg) {
  const t = document.getElementById("toast");
  t.innerText = msg;
  t.style.display = "block";

  setTimeout(() => {
    t.style.display = "none";
  }, 2000);
}

// Final auth and tracking overrides
function updateVillageField() {
  const villageField = document.getElementById('villageField');
  if (villageField) villageField.style.display = (authMode === 'signup' && loginType === 'farmer') ? 'block' : 'none';
}

function updateEmailField() {
  const emailField = document.getElementById('emailField');
  if (!emailField) return;
  const emailLabel = emailField.querySelector('.fl');
  const emailInput = document.getElementById('loginEmail');
  if (loginType === 'farmer') {
    if (emailLabel) emailLabel.textContent = 'Email (Optional)';
    if (emailInput) emailInput.placeholder = 'farmer@example.com';
  } else {
    if (emailLabel) emailLabel.textContent = 'Email';
    if (emailInput) emailInput.placeholder = 'your@email.com';
  }
}

function syncAuthButtonLabel() {
  const loginBtn = document.getElementById('loginBtn');
  const loginSub = document.getElementById('loginSub');
  const loginToggle = document.getElementById('loginToggle');
  if (!loginBtn) return;

  if (authMode === 'signup') {
    loginBtn.textContent = loginType === 'farmer' ? 'Create Farmer Account →' : 'Create Customer Account →';
    if (loginSub) {
      loginSub.textContent = loginType === 'farmer'
        ? 'Register your farm and start selling directly to customers'
        : 'Create your customer account to order fresh produce';
    }
    if (loginToggle) loginToggle.textContent = 'Sign in';
  } else {
    loginBtn.textContent = 'Sign In →';
    if (loginSub) loginSub.textContent = 'Welcome back! Sign in to continue';
    if (loginToggle) loginToggle.textContent = 'Register free';
  }
}

function switchTab(mode) {
  authMode = mode;
  loginTab = mode;

  const loginBtn = document.getElementById('tabLogin');
  const signupBtn = document.getElementById('tabSignup');
  const nameField = document.getElementById('nameField');
  const userTypeRow = document.getElementById('userTypeRow');

  if (loginBtn) loginBtn.classList.toggle('on', mode === 'login');
  if (signupBtn) signupBtn.classList.toggle('on', mode === 'signup');
  if (nameField) nameField.style.display = mode === 'signup' ? 'block' : 'none';
  if (userTypeRow) userTypeRow.style.display = mode === 'signup' ? 'block' : 'none';

  updateVillageField();
  updateEmailField();
  syncAuthButtonLabel();
}

function switchType(type) {
  loginType = type;
  document.getElementById('typeCust')?.classList.toggle('on', type === 'customer');
  document.getElementById('typeFarm')?.classList.toggle('on', type === 'farmer');
  updateVillageField();
  updateEmailField();
  syncAuthButtonLabel();
}

function getStoredUsers() {
  const users = readJSON(STORAGE_KEYS.users, []);
  if (users.length) return users;

  const legacyUsers = readJSON('users', []);
  const legacySingle = readJSON('user', null);
  const merged = [...legacyUsers, ...(legacySingle ? [legacySingle] : [])].filter(Boolean);
  if (merged.length) writeJSON(STORAGE_KEYS.users, merged);
  return merged;
}

function saveStoredUsers(users) {
  writeJSON(STORAGE_KEYS.users, users);
}

function updateAuthNav(isLoggedIn) {
  const loginNavBtn = document.getElementById('loginNavBtn');
  const mobileLoginNavBtn = document.getElementById('mobileLoginNavBtn');
  const profileWrap = document.getElementById('profileWrap');
  if (loginNavBtn) loginNavBtn.style.display = isLoggedIn ? 'none' : '';
  if (mobileLoginNavBtn) mobileLoginNavBtn.style.display = isLoggedIn ? 'none' : '';
  if (profileWrap) profileWrap.style.display = isLoggedIn ? 'block' : 'none';
}

function getCurrentLanguage() {
  return localStorage.getItem(STORAGE_KEYS.language) || 'English';
}

function updateLanguageButton() {
  const languageBtn = document.getElementById('languageBtn');
  if (languageBtn) languageBtn.textContent = `Language: ${getCurrentLanguage()}`;
}

function updateProfileMenu(user) {
  const safeUser = user || {};
  const userName = safeUser.name || 'User';
  const role = safeUser.type || 'customer';
  const email = safeUser.email || 'Not added';
  const avatar = userName.charAt(0).toUpperCase();

  const avatarEl = document.getElementById('profileAvatar');
  const greeting = document.getElementById('userGreeting');
  const roleMini = document.getElementById('profileRoleMini');
  const menuName = document.getElementById('profileMenuName');
  const menuRole = document.getElementById('profileMenuRole');
  const profileEmail = document.getElementById('profileEmail');

  if (avatarEl) avatarEl.textContent = avatar;
  if (greeting) greeting.textContent = userName;
  if (roleMini) roleMini.textContent = role;
  if (menuName) menuName.textContent = userName;
  if (menuRole) menuRole.textContent = role;
  if (profileEmail) profileEmail.textContent = email;
  updateLanguageButton();
}

function closeProfileMenu() {
  document.getElementById('profileWrap')?.classList.remove('open');
}

function toggleProfileMenu() {
  const wrap = document.getElementById('profileWrap');
  if (!wrap || wrap.style.display === 'none') return;
  wrap.classList.toggle('open');
}

function openContactFromProfile() {
  closeProfileMenu();
  showPage('contact');
}

function toggleLanguage() {
  const nextLanguage = getCurrentLanguage() === 'English' ? 'Hindi' : 'English';
  localStorage.setItem(STORAGE_KEYS.language, nextLanguage);
  updateLanguageButton();
  document.documentElement.lang = nextLanguage === 'Hindi' ? 'hi' : 'en';
  showToast(`Language set to ${nextLanguage}`);
  closeProfileMenu();
}

function showUserUI(user) {
  const logoutBtn = document.getElementById('logoutBtn');
  updateProfileMenu(user);
  if (logoutBtn) logoutBtn.style.display = 'none';
  updateAuthNav(true);
}

function clearUserUI() {
  const logoutBtn = document.getElementById('logoutBtn');
  const greeting = document.getElementById('userGreeting');
  const roleMini = document.getElementById('profileRoleMini');
  if (greeting) greeting.innerText = '';
  if (roleMini) roleMini.innerText = '';
  if (logoutBtn) logoutBtn.style.display = 'none';
  closeProfileMenu();
  updateAuthNav(false);
}

function handleAuth() {
  const name = document.getElementById('loginName')?.value.trim();
  const phone = document.getElementById('loginPhone')?.value.trim();
  const email = document.getElementById('loginEmail')?.value.trim().toLowerCase();
  const password = document.getElementById('loginPassword')?.value;
  const village = document.getElementById('loginVillage')?.value.trim();
  const phoneDigits = normalizePhone(phone);
  const users = getStoredUsers();

  if (!phone || !password) {
    showToast('Phone and password are required');
    return;
  }
  if (phoneDigits.length < 10) {
    showToast('Please enter a valid phone number');
    return;
  }

  if (authMode === 'signup') {
    if (!name) {
      showToast('Please enter your full name');
      return;
    }
    if (loginType === 'farmer' && !village) {
      showToast('Please enter your village or district');
      return;
    }

    const userExists = users.find(user =>
      normalizePhone(user.phone) === phoneDigits ||
      (email && user.email && user.email.toLowerCase() === email)
    );
    if (userExists) {
      showToast('An account with this phone or email already exists');
      return;
    }

    const user = {
      id: `USR${Date.now()}`,
      name,
      phone,
      email,
      password,
      village: loginType === 'farmer' ? village : '',
      type: loginType,
      createdAt: new Date().toISOString(),
    };
    users.push(user);
    saveStoredUsers(users);
    writeJSON(STORAGE_KEYS.currentUser, user);
    localStorage.setItem(STORAGE_KEYS.isLoggedIn, 'true');
    showUserUI(user);
    showToast(loginType === 'farmer' ? 'Farmer account created successfully' : 'Customer account created successfully');
    showPage('home');
    return;
  }

  const user = users.find(item =>
    item.password === password &&
    (normalizePhone(item.phone) === phoneDigits || (email && item.email?.toLowerCase() === email))
  );
  if (!user) {
    showToast('Invalid phone, email, or password');
    return;
  }

  writeJSON(STORAGE_KEYS.currentUser, user);
  localStorage.setItem(STORAGE_KEYS.isLoggedIn, 'true');
  showUserUI(user);
  showToast(`Welcome back, ${user.name}`);
  showPage('home');
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.currentUser);
  localStorage.removeItem(STORAGE_KEYS.isLoggedIn);
  clearUserUI();
  showToast('Logged out successfully');
  showPage('home');
}

function restoreSession() {
  const isLoggedIn = localStorage.getItem(STORAGE_KEYS.isLoggedIn);
  const currentUser = readJSON(STORAGE_KEYS.currentUser, null);
  document.documentElement.lang = getCurrentLanguage() === 'Hindi' ? 'hi' : 'en';
  updateLanguageButton();
  if (isLoggedIn && currentUser) {
    showUserUI(currentUser);
  } else {
    updateAuthNav(false);
  }
}

function renderTrackingPage() {
  const trackOrderId = document.getElementById('trackOrderId');
  if (!trackOrderId) return;
  const latestOrder = readJSON(STORAGE_KEYS.latestOrder, null);
  if (!latestOrder) {
    trackOrderId.textContent = 'No recent order found';
    return;
  }
  trackOrderId.textContent = `${latestOrder.id} • ${latestOrder.itemCount} item${latestOrder.itemCount > 1 ? 's' : ''} • ₹${latestOrder.total}`;
}

switchTab('login');
switchType('customer');
restoreSession();
document.addEventListener('click', (event) => {
  const wrap = document.getElementById('profileWrap');
  if (wrap && !wrap.contains(event.target)) closeProfileMenu();
});

// Final checkout and payment overrides
function buyNow(productId, qty = 1) {
  addToCart(productId, qty);
  if (!requireLoginForCheckout('Please login before placing an order')) return;
  showToast(`${products.find(p => p.id === productId).name} - Proceeding to checkout!`);
  setTimeout(() => showPage('checkout'), 400);
}

function modalBuyNow(productId) {
  addToCart(productId, modalQty);
  closeModal();
  if (!requireLoginForCheckout('Please login before placing an order')) return;
  showToast('Proceeding to checkout!');
  setTimeout(() => showPage('checkout'), 300);
}

function showPage(page) {
  if (page === 'checkout' && !requireLoginForCheckout('Please login to access checkout')) return;
  document.querySelectorAll('.page-view').forEach(p => p.style.display = 'none');
  document.getElementById(`page-${page}`).style.display = 'flex';
  currentPage = page;
  ['home','products','farmers','contact'].forEach(p => {
    const btn = document.getElementById(`nl-${p}`);
    if (btn) btn.classList.toggle('on', p === page);
  });
  const footer = document.getElementById('siteFooter');
  if (footer) footer.style.display = ['cart','checkout'].includes(page) ? 'none' : '';
  if (page === 'products') { renderCategoryFilter(); renderFarmerFilter(); renderProducts(); renderProductPageSearch(); }
  if (page === 'cart') renderCartPage();
  if (page === 'checkout') renderCheckoutPage();
  if (page === 'farmers') renderFarmersPage();
  if (page === 'home') { renderFeaturedGrid(); renderHomeFarmers(); }
  if (page === 'tracking') renderTrackingPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCheckoutPage() {
  const el = document.getElementById('checkoutContent');
  if (!el) return;
  const user = requireLoginForCheckout('Please login to access checkout');
  if (!user) return;

  const subtotal = cartTotal();
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryFee;
  const orderButtonLabel = `Place Order${document.getElementById('payment-online')?.checked ? ' & Pay Online' : ''}`;

  el.innerHTML = `
    <div class="ck-pg">
      <div style="max-width:900px;margin:0 auto">
        <button class="bk-btn" style="background:var(--gp);color:var(--gd);margin-bottom:18px" onclick="showPage('cart')">← Back to Cart</button>
        <div class="ck-inner">
          <div class="ck-card">
            <div class="ck-ct">Delivery Details</div>
            <div class="ck-login-note">Signed in as ${user.name} (${user.type || 'customer'})</div>
            <div class="fg"><label class="fl">Full Name</label><input class="fi" type="text" id="ck-name" placeholder="Full Name" value="${user.name || ''}" /></div>
            <div class="fg"><label class="fl">Phone Number</label><input class="fi" type="tel" id="ck-phone" placeholder="Phone Number" value="${user.phone || ''}" /></div>
            <div class="fg"><label class="fl">Email</label><input class="fi" type="email" id="ck-email" placeholder="your@email.com" value="${user.email || ''}" /></div>
            <div class="fg"><label class="fl">Delivery Address</label><input class="fi" type="text" id="ck-address" placeholder="Delivery Address" /></div>
            <div class="fg"><label class="fl">City</label><input class="fi" type="text" id="ck-city" placeholder="City" value="${user.village || ''}" /></div>
            <div class="fg"><label class="fl">Pincode</label><input class="fi" type="text" id="ck-pincode" placeholder="Pincode" /></div>
          </div>
          <div class="ck-card">
            <div class="ck-ct">Order Summary</div>
            ${cart.map(item => `<div class="os-row"><span>${item.emoji} ${item.name} x${item.qty}</span><span style="font-weight:600">₹${item.price * item.qty}</span></div>`).join('')}
            <div class="os-row"><span style="color:var(--bl)">Delivery</span><span style="font-weight:600;color:${deliveryFee === 0 ? 'var(--g)' : 'var(--br)'}">${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span></div>
            <div class="os-row"><span style="color:var(--bl)">Payment</span><span style="font-weight:600" id="paymentSummaryLabel">Choose below</span></div>
            <div class="os-tot"><span>Total</span><span class="os-pr">₹${total}</span></div>
            <div style="margin-top:8px;font-size:.74rem;color:var(--bl);background:var(--gp);padding:9px 12px;border-radius:8px">🚚 ${deliveryFee === 0 ? 'Free delivery unlocked! ✅' : `Add ₹${499 - subtotal} more for free delivery`}</div>
            <div class="ck-ct" style="margin-top:18px">Payment Method</div>
            <div class="pm-wrap">
              <label class="pm-option">
                <div><input type="radio" name="paymentMethod" id="payment-online" value="Online Payment" onchange="updatePaymentSelection()" /> <span class="pm-title">Online Payment</span></div>
                <div class="pm-sub">Pay securely with UPI, card, or net banking before confirming the order.</div>
              </label>
              <label class="pm-option">
                <div><input type="radio" name="paymentMethod" id="payment-cod" value="Cash on Delivery" onchange="updatePaymentSelection()" /> <span class="pm-title">Cash on Delivery</span></div>
                <div class="pm-sub">Pay in cash when your order arrives at your doorstep.</div>
              </label>
            </div>
            <div class="pm-online-box" id="onlinePaymentHint" style="display:none">Demo online payment enabled: after clicking place order, the order will be marked as paid online for this prototype.</div>
            <button class="ck-btn" style="margin-top:16px" id="placeOrderBtn" onclick="placeOrder()">✓ ${orderButtonLabel}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function updatePaymentSelection() {
  const selected = document.querySelector('input[name="paymentMethod"]:checked');
  const paymentLabel = document.getElementById('paymentSummaryLabel');
  const placeOrderBtn = document.getElementById('placeOrderBtn');
  const onlineHint = document.getElementById('onlinePaymentHint');
  const method = selected ? selected.value : 'Choose below';
  if (paymentLabel) paymentLabel.textContent = method;
  if (placeOrderBtn) placeOrderBtn.textContent = selected?.value === 'Online Payment' ? '✓ Pay Online & Place Order' : '✓ Place Order';
  if (onlineHint) onlineHint.style.display = selected?.value === 'Online Payment' ? 'block' : 'none';
}

function placeOrder() {
  const user = requireLoginForCheckout('Please login before placing an order');
  if (!user) return;

  const name = document.getElementById('ck-name')?.value.trim();
  const phone = document.getElementById('ck-phone')?.value.trim();
  const email = document.getElementById('ck-email')?.value.trim();
  const address = document.getElementById('ck-address')?.value.trim();
  const city = document.getElementById('ck-city')?.value.trim() || 'Your location';
  const pincode = document.getElementById('ck-pincode')?.value.trim();
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;
  const phoneDigits = normalizePhone(phone);

  if (!name || !phone || !address || !pincode) {
    showToast('Please fill in all required delivery fields');
    return;
  }
  if (phoneDigits.length < 10) {
    showToast('Please enter a valid phone number');
    return;
  }
  if (!paymentMethod) {
    showToast('Please choose a payment method');
    return;
  }

  const subtotal = cartTotal();
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryFee;
  const items = cart.reduce((sum, item) => sum + item.qty, 0);
  const oid = 'FD' + Math.floor(100000 + Math.random() * 900000);
  const paymentStatus = paymentMethod === 'Online Payment' ? 'Paid Online' : 'Cash on Delivery';

  writeJSON(STORAGE_KEYS.latestOrder, {
    id: oid,
    userId: user.id,
    name,
    phone,
    email,
    address,
    city,
    pincode,
    items: cart.map(item => ({ ...item })),
    itemCount: items,
    subtotal,
    deliveryFee,
    total,
    paymentMethod,
    paymentStatus,
    placedAt: new Date().toISOString(),
  });

  cart = [];
  updateNavBadges();

  const el = document.getElementById('checkoutContent');
  el.innerHTML = `
    <div class="suc-pg">
      <div class="suc-card">
        <div class="suc-ic">🎉</div>
        <div class="suc-tt">Order Placed!</div>
        <p class="suc-ms">Your fresh produce is on its way. The farmer has been notified and will dispatch within 24 hours.</p>
        <div class="suc-det">
          <div class="suc-dr"><span style="color:var(--bl)">Order ID</span><span>${oid}</span></div>
          <div class="suc-dr"><span style="color:var(--bl)">Items</span><span>${items} item${items > 1 ? 's' : ''}</span></div>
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

function renderTrackingPage() {
  const trackOrderId = document.getElementById('trackOrderId');
  if (!trackOrderId) return;
  const latestOrder = readJSON(STORAGE_KEYS.latestOrder, null);
  if (!latestOrder) {
    trackOrderId.textContent = 'No recent order found';
    return;
  }
  trackOrderId.textContent = `${latestOrder.id} • ${latestOrder.itemCount} item${latestOrder.itemCount > 1 ? 's' : ''} • ₹${latestOrder.total} • ${latestOrder.paymentStatus}`;
}
