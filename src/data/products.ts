export interface Product {
  id: string;
  name: string;
  unit: string;
  priceBY: number;
  priceRU: number;
  category: number;
  isEstimated: boolean;
  caloriesPer100g: number;
  protein: number;
  fat: number;
  carbs: number;
}

export const CATEGORIES = ["Овощи", "Мясо и рыба", "Бакалея", "Молочное и яйца"];

export const PRODUCTS_VEG: Record<string, Product> = {
  pot: { id: "pot", name: "Картофель", unit: "кг", priceBY: 1.32, priceRU: 43.68, category: 0, isEstimated: false, caloriesPer100g: 77, protein: 2.0, fat: 0.1, carbs: 17.5 },
  onion: { id: "onion", name: "Лук репчатый", unit: "кг", priceBY: 1.72, priceRU: 47.84, category: 0, isEstimated: false, caloriesPer100g: 40, protein: 1.1, fat: 0.1, carbs: 8.6 },
  car: { id: "car", name: "Морковь", unit: "кг", priceBY: 1.33, priceRU: 55.15, category: 0, isEstimated: false, caloriesPer100g: 41, protein: 0.9, fat: 0.2, carbs: 9.6 },
  cab: { id: "cab", name: "Капуста белая", unit: "кг", priceBY: 1.43, priceRU: 40.96, category: 0, isEstimated: false, caloriesPer100g: 27, protein: 1.8, fat: 0.1, carbs: 5.8 },
  tom: { id: "tom", name: "Помидоры", unit: "кг", priceBY: 5.5, priceRU: 223.93, category: 0, isEstimated: false, caloriesPer100g: 18, protein: 0.9, fat: 0.2, carbs: 3.9 },
  cuc: { id: "cuc", name: "Огурцы", unit: "кг", priceBY: 4.0, priceRU: 129.89, category: 0, isEstimated: false, caloriesPer100g: 15, protein: 0.8, fat: 0.1, carbs: 3.6 },
  mush: { id: "mush", name: "Шампиньоны", unit: "кг", priceBY: 9.0, priceRU: 400.0, category: 0, isEstimated: true, caloriesPer100g: 27, protein: 3.1, fat: 0.4, carbs: 3.3 },
  veg: { id: "veg", name: "Овощная смесь замороженная", unit: "кг", priceBY: 6.0, priceRU: 250.0, category: 0, isEstimated: true, caloriesPer100g: 55, protein: 1.5, fat: 0.2, carbs: 11.0 },
  zuc: { id: "zuc", name: "Кабачки", unit: "кг", priceBY: 3.0, priceRU: 100.0, category: 0, isEstimated: true, caloriesPer100g: 20, protein: 0.8, fat: 0.1, carbs: 4.6 },
  pep: { id: "pep", name: "Болгарский перец", unit: "кг", priceBY: 7.0, priceRU: 300.0, category: 0, isEstimated: true, caloriesPer100g: 27, protein: 1.3, fat: 0.3, carbs: 5.3 },
  pump: { id: "pump", name: "Тыква", unit: "кг", priceBY: 2.0, priceRU: 60.0, category: 0, isEstimated: true, caloriesPer100g: 26, protein: 1.0, fat: 0.1, carbs: 6.5 },
  spin: { id: "spin", name: "Шпинат", unit: "кг", priceBY: 12.0, priceRU: 500.0, category: 0, isEstimated: true, caloriesPer100g: 23, protein: 2.9, fat: 0.4, carbs: 3.6 },
  apple: { id: "apple", name: "Яблоки", unit: "кг", priceBY: 4.42, priceRU: 164.38, category: 0, isEstimated: false, caloriesPer100g: 52, protein: 0.4, fat: 0.2, carbs: 14.0 },
};

export const PRODUCTS_MEAT: Record<string, Product> = {
  leg: { id: "leg", name: "Куриные бёдра", unit: "кг", priceBY: 8.0, priceRU: 280.0, category: 1, isEstimated: true, caloriesPer100g: 200, protein: 16.0, fat: 15.0, carbs: 0.0 },
  fil: { id: "fil", name: "Куриное филе", unit: "кг", priceBY: 13.0, priceRU: 480.0, category: 1, isEstimated: true, caloriesPer100g: 115, protein: 23.0, fat: 2.0, carbs: 0.0 },
  cmin: { id: "cmin", name: "Куриный фарш", unit: "кг", priceBY: 10.0, priceRU: 350.0, category: 1, isEstimated: true, caloriesPer100g: 150, protein: 15.0, fat: 10.0, carbs: 0.0 },
  min: { id: "min", name: "Смешанный фарш", unit: "кг", priceBY: 12.0, priceRU: 450.0, category: 1, isEstimated: true, caloriesPer100g: 250, protein: 14.0, fat: 20.0, carbs: 0.0 },
  fish: { id: "fish", name: "Филе белой рыбы", unit: "кг", priceBY: 11.0, priceRU: 400.0, category: 1, isEstimated: true, caloriesPer100g: 80, protein: 18.0, fat: 1.0, carbs: 0.0 },
  sau: { id: "sau", name: "Сосиски", unit: "кг", priceBY: 8.0, priceRU: 330.0, category: 1, isEstimated: true, caloriesPer100g: 260, protein: 12.0, fat: 22.0, carbs: 2.0 },
  mack: { id: "mack", name: "Скумбрия", unit: "кг", priceBY: 10.0, priceRU: 380.0, category: 1, isEstimated: true, caloriesPer100g: 200, protein: 18.0, fat: 14.0, carbs: 0.0 },
  tur: { id: "tur", name: "Филе индейки", unit: "кг", priceBY: 15.0, priceRU: 550.0, category: 1, isEstimated: true, caloriesPer100g: 115, protein: 24.0, fat: 2.0, carbs: 0.0 },
};

export const PRODUCTS_GROCERY: Record<string, Product> = {
  buck: { id: "buck", name: "Гречка", unit: "кг", priceBY: 2.73, priceRU: 87.03, category: 2, isEstimated: false, caloriesPer100g: 340, protein: 12.0, fat: 3.0, carbs: 68.0 },
  rice: { id: "rice", name: "Рис", unit: "кг", priceBY: 4.51, priceRU: 101.99, category: 2, isEstimated: false, caloriesPer100g: 350, protein: 7.0, fat: 0.5, carbs: 78.0 },
  pas: { id: "pas", name: "Макароны", unit: "кг", priceBY: 3.29, priceRU: 122.81, category: 2, isEstimated: false, caloriesPer100g: 350, protein: 12.0, fat: 1.5, carbs: 70.0 },
  len: { id: "len", name: "Чечевица", unit: "кг", priceBY: 6.0, priceRU: 160.0, category: 2, isEstimated: true, caloriesPer100g: 330, protein: 25.0, fat: 1.0, carbs: 55.0 },
  bean: { id: "bean", name: "Фасоль в банке", unit: "шт", priceBY: 3.0, priceRU: 100.0, category: 2, isEstimated: true, caloriesPer100g: 300, protein: 9.0, fat: 0.5, carbs: 55.0 },
  flour: { id: "flour", name: "Мука", unit: "кг", priceBY: 1.69, priceRU: 52.74, category: 2, isEstimated: false, caloriesPer100g: 340, protein: 10.0, fat: 1.0, carbs: 75.0 },
  tp: { id: "tp", name: "Томатная паста", unit: "кг", priceBY: 9.0, priceRU: 350.0, category: 2, isEstimated: true, caloriesPer100g: 80, protein: 4.0, fat: 0.5, carbs: 15.0 },
  oil: { id: "oil", name: "Растительное масло", unit: "л", priceBY: 6.1, priceRU: 145.38, category: 2, isEstimated: false, caloriesPer100g: 900, protein: 0.0, fat: 100.0, carbs: 0.0 },
  chk: { id: "chk", name: "Нут сухой", unit: "кг", priceBY: 7.0, priceRU: 200.0, category: 2, isEstimated: true, caloriesPer100g: 340, protein: 20.0, fat: 6.0, carbs: 55.0 },
  oat: { id: "oat", name: "Овсяные хлопья", unit: "кг", priceBY: 3.23, priceRU: 90.0, category: 2, isEstimated: true, caloriesPer100g: 360, protein: 12.0, fat: 6.0, carbs: 65.0 },
  oliv: { id: "oliv", name: "Оливковое масло", unit: "л", priceBY: 32.0, priceRU: 1000.0, category: 2, isEstimated: true, caloriesPer100g: 900, protein: 0.0, fat: 100.0, carbs: 0.0 },
  spc: { id: "spc", name: "Специи и соль", unit: "кг", priceBY: 40.0, priceRU: 1500.0, category: 2, isEstimated: true, caloriesPer100g: 0, protein: 0.0, fat: 0.0, carbs: 0.0 },
};

export const PRODUCTS_DAIRY: Record<string, Product> = {
  egg: { id: "egg", name: "Яйца", unit: "шт", priceBY: 0.416, priceRU: 10.678, category: 3, isEstimated: false, caloriesPer100g: 75, protein: 6.0, fat: 5.0, carbs: 0.6 },
  sc: { id: "sc", name: "Сметана", unit: "кг", priceBY: 9.8, priceRU: 363.03, category: 3, isEstimated: false, caloriesPer100g: 200, protein: 3.0, fat: 20.0, carbs: 4.0 },
  ch: { id: "ch", name: "Сыр", unit: "кг", priceBY: 23.64, priceRU: 932.91, category: 3, isEstimated: false, caloriesPer100g: 350, protein: 25.0, fat: 28.0, carbs: 3.0 },
  milk: { id: "milk", name: "Молоко", unit: "л", priceBY: 2.41, priceRU: 82.08, category: 3, isEstimated: false, caloriesPer100g: 55, protein: 3.2, fat: 3.2, carbs: 4.8 },
  cot: { id: "cot", name: "Творог", unit: "кг", priceBY: 10.96, priceRU: 423.55, category: 3, isEstimated: false, caloriesPer100g: 120, protein: 17.0, fat: 5.0, carbs: 3.0 },
};

export const PRODUCTS: Record<string, Product> = {
  ...PRODUCTS_VEG,
  ...PRODUCTS_MEAT,
  ...PRODUCTS_GROCERY,
  ...PRODUCTS_DAIRY,
};