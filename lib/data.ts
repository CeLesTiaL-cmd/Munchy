// Famous Restaurants in Chittagong, Bangladesh
export interface Restaurant {
  id: string
  name: string
  description: string
  cuisine: string[]
  rating: number
  reviewCount: number
  deliveryTime: string
  deliveryFee: number
  minOrder: number
  image: string
  logo: string
  address: string
  area: string
  isOpen: boolean
  isFeatured: boolean
  discount?: string
}

export interface FoodItem {
  id: string
  restaurantId: string
  name: string
  description: string
  price: number
  category: string
  image: string
  rating: number
  isPopular: boolean
  isSpicy: boolean
  spiceLevel?: string
  calories?: string
  prepTime: string
  ingredients?: string
  stock: number
  isAvailable: boolean
}

export interface CartItem extends FoodItem {
  quantity: number
}

// Famous Chittagong Restaurants
export const restaurants: Restaurant[] = [
  {
    id: "haji-biryani",
    name: "Haji Biryani House",
    description: "Legendary biryani since 1939. Famous for authentic Kacchi Biryani with secret family recipe.",
    cuisine: ["Biryani", "Mughlai", "Bengali"],
    rating: 4.9,
    reviewCount: 2847,
    deliveryTime: "30-45 min",
    deliveryFee: 40,
    minOrder: 300,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=100&q=80",
    address: "Andarkilla, Chittagong",
    area: "Andarkilla",
    isOpen: true,
    isFeatured: true,
    discount: "15% OFF"
  },
  {
    id: "kasturi",
    name: "Kasturi Restaurant",
    description: "Premium dining experience with authentic Bengali and Indian cuisine. Known for their special thali.",
    cuisine: ["Bengali", "Indian", "Chinese"],
    rating: 4.7,
    reviewCount: 1923,
    deliveryTime: "25-40 min",
    deliveryFee: 50,
    minOrder: 400,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=100&q=80",
    address: "GEC Circle, Chittagong",
    area: "GEC",
    isOpen: true,
    isFeatured: true
  },
  {
    id: "pizza-hut-ctg",
    name: "Pizza Hut",
    description: "World-famous pizza chain. Fresh pizzas, pastas, and sides made to order.",
    cuisine: ["Pizza", "Italian", "Fast Food"],
    rating: 4.5,
    reviewCount: 3421,
    deliveryTime: "25-35 min",
    deliveryFee: 60,
    minOrder: 500,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100&q=80",
    address: "Agrabad, Chittagong",
    area: "Agrabad",
    isOpen: true,
    isFeatured: true,
    discount: "Buy 1 Get 1"
  },
  {
    id: "sultan-dine",
    name: "Sultan's Dine",
    description: "Authentic Mughlai and Kacchi biryani. A household name in Chittagong for decades.",
    cuisine: ["Biryani", "Mughlai", "Kebab"],
    rating: 4.8,
    reviewCount: 2156,
    deliveryTime: "35-50 min",
    deliveryFee: 45,
    minOrder: 350,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=100&q=80",
    address: "Nasirabad, Chittagong",
    area: "Nasirabad",
    isOpen: true,
    isFeatured: false
  },
  {
    id: "kfc-chittagong",
    name: "KFC",
    description: "Finger lickin' good! Famous fried chicken, burgers, and sides.",
    cuisine: ["Fast Food", "Chicken", "American"],
    rating: 4.4,
    reviewCount: 4521,
    deliveryTime: "20-30 min",
    deliveryFee: 50,
    minOrder: 300,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?w=100&q=80",
    address: "Agrabad Commercial Area",
    area: "Agrabad",
    isOpen: true,
    isFeatured: true
  },
  {
    id: "tak-kee",
    name: "Tak Kee Restaurant",
    description: "Authentic Chinese cuisine. Best dim sum and noodles in Chittagong since 1970.",
    cuisine: ["Chinese", "Thai", "Asian"],
    rating: 4.6,
    reviewCount: 1876,
    deliveryTime: "30-45 min",
    deliveryFee: 55,
    minOrder: 400,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=100&q=80",
    address: "OR Nizam Road, Chittagong",
    area: "OR Nizam Road",
    isOpen: true,
    isFeatured: false
  },
  {
    id: "madras-cafe",
    name: "Madras Cafe",
    description: "South Indian specialties. Best dosa, idli, and filter coffee in the city.",
    cuisine: ["South Indian", "Vegetarian", "Coffee"],
    rating: 4.5,
    reviewCount: 1234,
    deliveryTime: "20-35 min",
    deliveryFee: 40,
    minOrder: 200,
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=100&q=80",
    address: "Khulshi, Chittagong",
    area: "Khulshi",
    isOpen: true,
    isFeatured: false
  },
  {
    id: "burger-king-ctg",
    name: "Burger King",
    description: "Home of the Whopper. Flame-grilled burgers and sides.",
    cuisine: ["Fast Food", "Burger", "American"],
    rating: 4.3,
    reviewCount: 2987,
    deliveryTime: "20-30 min",
    deliveryFee: 50,
    minOrder: 300,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=100&q=80",
    address: "GEC Convention Center",
    area: "GEC",
    isOpen: true,
    isFeatured: true,
    discount: "20% OFF"
  },
  {
    id: "mezban-house",
    name: "Mezban House",
    description: "Traditional Chittagonian Mezban beef. Authentic local flavors and recipes.",
    cuisine: ["Chittagonian", "Bengali", "Beef"],
    rating: 4.7,
    reviewCount: 1567,
    deliveryTime: "35-50 min",
    deliveryFee: 45,
    minOrder: 400,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=100&q=80",
    address: "Chawkbazar, Chittagong",
    area: "Chawkbazar",
    isOpen: true,
    isFeatured: false
  },
  {
    id: "thai-emerald",
    name: "Thai Emerald",
    description: "Authentic Thai cuisine with fresh ingredients. Best pad thai and curries.",
    cuisine: ["Thai", "Asian", "Seafood"],
    rating: 4.6,
    reviewCount: 987,
    deliveryTime: "30-45 min",
    deliveryFee: 60,
    minOrder: 500,
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=100&q=80",
    address: "Hotel Agrabad, Chittagong",
    area: "Agrabad",
    isOpen: false,
    isFeatured: false
  }
]

// Food items by restaurant
export const foodItems: FoodItem[] = [
  // Haji Biryani House
  {
    id: "haji-kacchi",
    restaurantId: "haji-biryani",
    name: "Special Kacchi Biryani",
    description: "Signature mutton kacchi with aromatic basmati rice, saffron, and secret spices. Served with borani and salad.",
    price: 450,
    category: "Biryani",
    image: "https://images.unsplash.com/photo-1705174299330-939dd03cc864?w=500&q=80",
    rating: 4.9,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Medium",
    calories: "850 kcal",
    prepTime: "25 min",
    ingredients: "Mutton, Basmati rice, Saffron, Fried onions, Boiled egg",
    stock: 50,
    isAvailable: true
  },
  {
    id: "haji-chicken-biryani",
    restaurantId: "haji-biryani",
    name: "Chicken Biryani",
    description: "Tender chicken pieces with fragrant long-grain rice and aromatic spices.",
    price: 320,
    category: "Biryani",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&q=80",
    rating: 4.7,
    isPopular: true,
    isSpicy: false,
    spiceLevel: "Mild",
    calories: "680 kcal",
    prepTime: "20 min",
    ingredients: "Chicken, Basmati rice, Ghee, Spices",
    stock: 80,
    isAvailable: true
  },
  {
    id: "haji-beef-tehari",
    restaurantId: "haji-biryani",
    name: "Beef Tehari",
    description: "Classic beef tehari with perfectly spiced rice and tender beef chunks.",
    price: 280,
    category: "Rice",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&q=80",
    rating: 4.6,
    isPopular: false,
    isSpicy: true,
    spiceLevel: "Medium",
    calories: "720 kcal",
    prepTime: "18 min",
    stock: 40,
    isAvailable: true
  },
  {
    id: "haji-mutton-rezala",
    restaurantId: "haji-biryani",
    name: "Mutton Rezala",
    description: "Creamy white mutton curry with yogurt and cashew gravy.",
    price: 520,
    category: "Curry",
    image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500&q=80",
    rating: 4.8,
    isPopular: true,
    isSpicy: false,
    spiceLevel: "Mild",
    calories: "620 kcal",
    prepTime: "30 min",
    stock: 25,
    isAvailable: true
  },
  {
    id: "haji-firni",
    restaurantId: "haji-biryani",
    name: "Special Firni",
    description: "Traditional rice pudding with cardamom and pistachios.",
    price: 120,
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&q=80",
    rating: 4.5,
    isPopular: false,
    isSpicy: false,
    calories: "280 kcal",
    prepTime: "5 min",
    stock: 100,
    isAvailable: true
  },

  // Pizza Hut
  {
    id: "ph-supreme",
    restaurantId: "pizza-hut-ctg",
    name: "Supreme Pizza",
    description: "Loaded with pepperoni, sausage, mushrooms, olives, and bell peppers.",
    price: 899,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80",
    rating: 4.7,
    isPopular: true,
    isSpicy: false,
    spiceLevel: "Mild",
    calories: "920 kcal",
    prepTime: "25 min",
    ingredients: "Pepperoni, Sausage, Mushrooms, Olives, Bell peppers",
    stock: 30,
    isAvailable: true
  },
  {
    id: "ph-bbq-chicken",
    restaurantId: "pizza-hut-ctg",
    name: "BBQ Chicken Pizza",
    description: "Smoky BBQ sauce with grilled chicken, red onions, and cilantro.",
    price: 849,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80",
    rating: 4.8,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Medium",
    calories: "880 kcal",
    prepTime: "22 min",
    stock: 35,
    isAvailable: true
  },
  {
    id: "ph-margherita",
    restaurantId: "pizza-hut-ctg",
    name: "Margherita",
    description: "Classic pizza with fresh mozzarella, tomato sauce, and basil.",
    price: 649,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&q=80",
    rating: 4.5,
    isPopular: false,
    isSpicy: false,
    calories: "780 kcal",
    prepTime: "18 min",
    stock: 50,
    isAvailable: true
  },
  {
    id: "ph-garlic-bread",
    restaurantId: "pizza-hut-ctg",
    name: "Garlic Bread",
    description: "Crispy bread with garlic butter and herbs.",
    price: 249,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=500&q=80",
    rating: 4.4,
    isPopular: false,
    isSpicy: false,
    calories: "320 kcal",
    prepTime: "10 min",
    stock: 100,
    isAvailable: true
  },
  {
    id: "ph-pasta",
    restaurantId: "pizza-hut-ctg",
    name: "Creamy Alfredo Pasta",
    description: "Penne pasta in rich creamy alfredo sauce with chicken.",
    price: 549,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&q=80",
    rating: 4.6,
    isPopular: false,
    isSpicy: false,
    calories: "720 kcal",
    prepTime: "15 min",
    stock: 40,
    isAvailable: true
  },

  // KFC
  {
    id: "kfc-bucket",
    restaurantId: "kfc-chittagong",
    name: "8pc Chicken Bucket",
    description: "8 pieces of our signature fried chicken - crispy outside, juicy inside.",
    price: 1199,
    category: "Chicken",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&q=80",
    rating: 4.6,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Hot",
    calories: "1800 kcal",
    prepTime: "15 min",
    stock: 50,
    isAvailable: true
  },
  {
    id: "kfc-zinger",
    restaurantId: "kfc-chittagong",
    name: "Zinger Burger",
    description: "Crispy fried chicken fillet with spicy mayo, lettuce in a sesame bun.",
    price: 399,
    category: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
    rating: 4.7,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Hot",
    calories: "540 kcal",
    prepTime: "10 min",
    stock: 100,
    isAvailable: true
  },
  {
    id: "kfc-wings",
    restaurantId: "kfc-chittagong",
    name: "Hot Wings (6pc)",
    description: "Crispy wings tossed in our signature hot sauce.",
    price: 349,
    category: "Chicken",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80",
    rating: 4.8,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Extra Hot",
    calories: "490 kcal",
    prepTime: "12 min",
    stock: 80,
    isAvailable: true
  },
  {
    id: "kfc-fries",
    restaurantId: "kfc-chittagong",
    name: "Large Fries",
    description: "Golden crispy fries with seasoning.",
    price: 149,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&q=80",
    rating: 4.3,
    isPopular: false,
    isSpicy: false,
    calories: "380 kcal",
    prepTime: "5 min",
    stock: 200,
    isAvailable: true
  },
  {
    id: "kfc-coleslaw",
    restaurantId: "kfc-chittagong",
    name: "Coleslaw",
    description: "Fresh creamy coleslaw salad.",
    price: 99,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1625938145744-533e82e39989?w=500&q=80",
    rating: 4.2,
    isPopular: false,
    isSpicy: false,
    calories: "180 kcal",
    prepTime: "2 min",
    stock: 150,
    isAvailable: true
  },

  // Burger King
  {
    id: "bk-whopper",
    restaurantId: "burger-king-ctg",
    name: "Whopper",
    description: "Flame-grilled beef patty with tomatoes, lettuce, mayo, pickles, and onions.",
    price: 449,
    category: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
    rating: 4.7,
    isPopular: true,
    isSpicy: false,
    spiceLevel: "Mild",
    calories: "657 kcal",
    prepTime: "10 min",
    stock: 100,
    isAvailable: true
  },
  {
    id: "bk-double-whopper",
    restaurantId: "burger-king-ctg",
    name: "Double Whopper",
    description: "Two flame-grilled beef patties with all the classic toppings.",
    price: 599,
    category: "Burger",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80",
    rating: 4.8,
    isPopular: true,
    isSpicy: false,
    spiceLevel: "Mild",
    calories: "900 kcal",
    prepTime: "12 min",
    stock: 60,
    isAvailable: true
  },
  {
    id: "bk-chicken-royale",
    restaurantId: "burger-king-ctg",
    name: "Chicken Royale",
    description: "Crispy chicken patty with lettuce and creamy mayo.",
    price: 349,
    category: "Burger",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500&q=80",
    rating: 4.5,
    isPopular: false,
    isSpicy: false,
    calories: "520 kcal",
    prepTime: "8 min",
    stock: 80,
    isAvailable: true
  },
  {
    id: "bk-onion-rings",
    restaurantId: "burger-king-ctg",
    name: "Onion Rings",
    description: "Crispy golden onion rings.",
    price: 169,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&q=80",
    rating: 4.4,
    isPopular: false,
    isSpicy: false,
    calories: "320 kcal",
    prepTime: "5 min",
    stock: 120,
    isAvailable: true
  },

  // Kasturi Restaurant
  {
    id: "kasturi-thali",
    restaurantId: "kasturi",
    name: "Special Thali",
    description: "Complete meal with rice, dal, 2 curries, salad, papad, and dessert.",
    price: 550,
    category: "Thali",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&q=80",
    rating: 4.8,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Medium",
    calories: "950 kcal",
    prepTime: "20 min",
    stock: 30,
    isAvailable: true
  },
  {
    id: "kasturi-fish-curry",
    restaurantId: "kasturi",
    name: "Hilsha Fish Curry",
    description: "Premium Hilsha fish in traditional Bengali mustard curry.",
    price: 680,
    category: "Fish",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&q=80",
    rating: 4.9,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Medium",
    calories: "480 kcal",
    prepTime: "25 min",
    stock: 15,
    isAvailable: true
  },
  {
    id: "kasturi-butter-chicken",
    restaurantId: "kasturi",
    name: "Butter Chicken",
    description: "Tender chicken in rich, creamy tomato-based curry.",
    price: 420,
    category: "Curry",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&q=80",
    rating: 4.7,
    isPopular: true,
    isSpicy: false,
    spiceLevel: "Mild",
    calories: "550 kcal",
    prepTime: "18 min",
    stock: 40,
    isAvailable: true
  },
  {
    id: "kasturi-naan",
    restaurantId: "kasturi",
    name: "Butter Naan",
    description: "Soft leavened bread brushed with butter.",
    price: 60,
    category: "Bread",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80",
    rating: 4.5,
    isPopular: false,
    isSpicy: false,
    calories: "180 kcal",
    prepTime: "8 min",
    stock: 200,
    isAvailable: true
  },

  // Sultan's Dine
  {
    id: "sultan-kacchi",
    restaurantId: "sultan-dine",
    name: "Royal Kacchi Biryani",
    description: "Premium quality mutton kacchi with extra ghee and special spices.",
    price: 520,
    category: "Biryani",
    image: "https://images.unsplash.com/photo-1705174299330-939dd03cc864?w=500&q=80",
    rating: 4.9,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Medium",
    calories: "920 kcal",
    prepTime: "30 min",
    stock: 40,
    isAvailable: true
  },
  {
    id: "sultan-kebab",
    restaurantId: "sultan-dine",
    name: "Seekh Kebab (6pc)",
    description: "Juicy minced meat kebabs grilled to perfection.",
    price: 380,
    category: "Kebab",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&q=80",
    rating: 4.7,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Medium",
    calories: "420 kcal",
    prepTime: "15 min",
    stock: 50,
    isAvailable: true
  },
  {
    id: "sultan-roast",
    restaurantId: "sultan-dine",
    name: "Chicken Roast",
    description: "Whole chicken roasted with special Bengali spices.",
    price: 650,
    category: "Chicken",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&q=80",
    rating: 4.6,
    isPopular: false,
    isSpicy: true,
    spiceLevel: "Mild",
    calories: "720 kcal",
    prepTime: "35 min",
    stock: 20,
    isAvailable: true
  },

  // Tak Kee
  {
    id: "tak-dimsum",
    restaurantId: "tak-kee",
    name: "Dim Sum Platter",
    description: "Assorted steamed dumplings with soy dipping sauce.",
    price: 450,
    category: "Dim Sum",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&q=80",
    rating: 4.8,
    isPopular: true,
    isSpicy: false,
    calories: "380 kcal",
    prepTime: "20 min",
    stock: 30,
    isAvailable: true
  },
  {
    id: "tak-noodles",
    restaurantId: "tak-kee",
    name: "Chow Mein",
    description: "Stir-fried noodles with vegetables and choice of protein.",
    price: 320,
    category: "Noodles",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&q=80",
    rating: 4.6,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Mild",
    calories: "520 kcal",
    prepTime: "15 min",
    stock: 60,
    isAvailable: true
  },
  {
    id: "tak-fried-rice",
    restaurantId: "tak-kee",
    name: "Special Fried Rice",
    description: "Wok-tossed rice with egg, vegetables, and chicken.",
    price: 280,
    category: "Rice",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80",
    rating: 4.5,
    isPopular: false,
    isSpicy: false,
    calories: "480 kcal",
    prepTime: "12 min",
    stock: 80,
    isAvailable: true
  },
  {
    id: "tak-manchurian",
    restaurantId: "tak-kee",
    name: "Chicken Manchurian",
    description: "Crispy chicken in tangy Indo-Chinese sauce.",
    price: 380,
    category: "Main",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=500&q=80",
    rating: 4.7,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Medium",
    calories: "450 kcal",
    prepTime: "18 min",
    stock: 45,
    isAvailable: true
  },

  // Mezban House
  {
    id: "mezban-beef",
    restaurantId: "mezban-house",
    name: "Mezban Beef",
    description: "Traditional Chittagonian spiced beef curry. A local delicacy.",
    price: 420,
    category: "Beef",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80",
    rating: 4.9,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Hot",
    calories: "580 kcal",
    prepTime: "25 min",
    stock: 35,
    isAvailable: true
  },
  {
    id: "mezban-polao",
    restaurantId: "mezban-house",
    name: "Aromatic Polao",
    description: "Fragrant rice cooked with ghee and whole spices.",
    price: 180,
    category: "Rice",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&q=80",
    rating: 4.6,
    isPopular: false,
    isSpicy: false,
    calories: "380 kcal",
    prepTime: "15 min",
    stock: 100,
    isAvailable: true
  },
  {
    id: "mezban-combo",
    restaurantId: "mezban-house",
    name: "Mezban Combo",
    description: "Mezban beef + Polao + Salad. Complete traditional meal.",
    price: 580,
    category: "Combo",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80",
    rating: 4.8,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Hot",
    calories: "980 kcal",
    prepTime: "25 min",
    stock: 25,
    isAvailable: true
  },

  // Madras Cafe
  {
    id: "madras-dosa",
    restaurantId: "madras-cafe",
    name: "Masala Dosa",
    description: "Crispy rice crepe filled with spiced potato filling. Served with sambar and chutney.",
    price: 180,
    category: "Dosa",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&q=80",
    rating: 4.7,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Mild",
    calories: "380 kcal",
    prepTime: "12 min",
    stock: 80,
    isAvailable: true
  },
  {
    id: "madras-idli",
    restaurantId: "madras-cafe",
    name: "Idli Sambar (4pc)",
    description: "Soft steamed rice cakes with lentil soup and chutneys.",
    price: 140,
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&q=80",
    rating: 4.6,
    isPopular: true,
    isSpicy: false,
    calories: "280 kcal",
    prepTime: "8 min",
    stock: 100,
    isAvailable: true
  },
  {
    id: "madras-vada",
    restaurantId: "madras-cafe",
    name: "Medu Vada (3pc)",
    description: "Crispy lentil donuts served with sambar and chutney.",
    price: 120,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=500&q=80",
    rating: 4.5,
    isPopular: false,
    isSpicy: false,
    calories: "320 kcal",
    prepTime: "10 min",
    stock: 60,
    isAvailable: true
  },
  {
    id: "madras-filter-coffee",
    restaurantId: "madras-cafe",
    name: "Filter Coffee",
    description: "Traditional South Indian filter coffee with frothy milk.",
    price: 80,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=500&q=80",
    rating: 4.8,
    isPopular: true,
    isSpicy: false,
    calories: "120 kcal",
    prepTime: "5 min",
    stock: 200,
    isAvailable: true
  },

  // Thai Emerald
  {
    id: "thai-pad-thai",
    restaurantId: "thai-emerald",
    name: "Pad Thai",
    description: "Stir-fried rice noodles with shrimp, tofu, peanuts, and lime.",
    price: 480,
    category: "Noodles",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=500&q=80",
    rating: 4.8,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Medium",
    calories: "520 kcal",
    prepTime: "18 min",
    stock: 30,
    isAvailable: true
  },
  {
    id: "thai-green-curry",
    restaurantId: "thai-emerald",
    name: "Green Curry",
    description: "Aromatic Thai green curry with chicken and vegetables.",
    price: 520,
    category: "Curry",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=500&q=80",
    rating: 4.7,
    isPopular: true,
    isSpicy: true,
    spiceLevel: "Hot",
    calories: "480 kcal",
    prepTime: "20 min",
    stock: 25,
    isAvailable: true
  },
  {
    id: "thai-tom-yum",
    restaurantId: "thai-emerald",
    name: "Tom Yum Soup",
    description: "Hot and sour Thai soup with shrimp and mushrooms.",
    price: 380,
    category: "Soup",
    image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=500&q=80",
    rating: 4.6,
    isPopular: false,
    isSpicy: true,
    spiceLevel: "Hot",
    calories: "180 kcal",
    prepTime: "15 min",
    stock: 40,
    isAvailable: true
  }
]

// Get food items for a specific restaurant
export function getFoodsByRestaurant(restaurantId: string): FoodItem[] {
  return foodItems.filter(item => item.restaurantId === restaurantId)
}

// Get restaurant by ID
export function getRestaurantById(id: string): Restaurant | undefined {
  return restaurants.find(r => r.id === id)
}

// Get unique categories for a restaurant
export function getCategoriesForRestaurant(restaurantId: string): string[] {
  const foods = getFoodsByRestaurant(restaurantId)
  return [...new Set(foods.map(f => f.category))]
}
