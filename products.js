const products = {
  // ===== ФРУКТЫ =====
  "яблоко": { calories: 52, protein: 0.3, fat: 0.2, carbs: 14 },
  "груша": { calories: 57, protein: 0.4, fat: 0.1, carbs: 15 },
  "банан": { calories: 89, protein: 1.1, fat: 0.3, carbs: 23 },
  "апельсин": { calories: 47, protein: 0.9, fat: 0.1, carbs: 12 },
  "мандарин": { calories: 53, protein: 0.8, fat: 0.3, carbs: 13 },
  "лимон": { calories: 29, protein: 1.1, fat: 0.3, carbs: 9 },
  "киви": { calories: 61, protein: 1.1, fat: 0.5, carbs: 15 },
  "манго": { calories: 60, protein: 0.8, fat: 0.4, carbs: 15 },
  "виноград": { calories: 69, protein: 0.7, fat: 0.2, carbs: 18 },
  "арбуз": { calories: 30, protein: 0.6, fat: 0.2, carbs: 8 },
  "дыня": { calories: 34, protein: 0.8, fat: 0.2, carbs: 8 },
  "клубника": { calories: 32, protein: 0.7, fat: 0.3, carbs: 8 },
  "малина": { calories: 52, protein: 1.2, fat: 0.7, carbs: 12 },
  "черника": { calories: 57, protein: 0.7, fat: 0.3, carbs: 14 },
  "авокадо": { calories: 160, protein: 2.0, fat: 14.7, carbs: 8.5 },
  "персик": { calories: 39, protein: 0.9, fat: 0.3, carbs: 10 },
  "нектарин": { calories: 44, protein: 1.1, fat: 0.3, carbs: 11 },
  "слива": { calories: 46, protein: 0.7, fat: 0.3, carbs: 11 },
  "абрикос": { calories: 48, protein: 1.4, fat: 0.4, carbs: 11 },
  "гранат": { calories: 83, protein: 1.7, fat: 1.2, carbs: 19 },
  "ананас": { calories: 50, protein: 0.5, fat: 0.1, carbs: 13 },

  // ===== ОВОЩИ =====
  "картофель": { calories: 77, protein: 2.0, fat: 0.1, carbs: 17 },
  "батат": { calories: 86, protein: 1.6, fat: 0.1, carbs: 20 },
  "морковь": { calories: 41, protein: 0.9, fat: 0.2, carbs: 10 },
  "свёкла": { calories: 43, protein: 1.6, fat: 0.2, carbs: 10 },
  "помидор": { calories: 18, protein: 0.9, fat: 0.2, carbs: 4 },
  "огурец": { calories: 15, protein: 0.7, fat: 0.1, carbs: 3.6 },
  "капуста белокочанная": { calories: 25, protein: 1.3, fat: 0.1, carbs: 6 },
  "брокколи": { calories: 34, protein: 2.8, fat: 0.4, carbs: 7 },
  "цветная капуста": { calories: 25, protein: 1.9, fat: 0.3, carbs: 5 },
  "болгарский перец": { calories: 27, protein: 1.0, fat: 0.3, carbs: 6 },
  "баклажан": { calories: 24, protein: 1.2, fat: 0.1, carbs: 6 },
  "кабачок": { calories: 24, protein: 0.6, fat: 0.3, carbs: 4.6 },
  "тыква": { calories: 26, protein: 1.0, fat: 0.1, carbs: 6.5 },
  "лук репчатый": { calories: 40, protein: 1.1, fat: 0.1, carbs: 9 },
  "чеснок": { calories: 149, protein: 6.4, fat: 0.5, carbs: 33 },
  "шпинат": { calories: 23, protein: 2.9, fat: 0.4, carbs: 3.6 },
  "редис": { calories: 19, protein: 1.2, fat: 0.1, carbs: 3.4 },
  "сельдерей": { calories: 16, protein: 0.7, fat: 0.2, carbs: 3 },
  "кукуруза": { calories: 96, protein: 3.4, fat: 1.5, carbs: 21 },

  // ===== КРУПЫ И ЗЛАКИ =====
  "рис белый": { calories: 344, protein: 6.7, fat: 0.7, carbs: 78 },
  "гречка": { calories: 343, protein: 13.3, fat: 3.4, carbs: 72 },
  "овсянка": { calories: 366, protein: 12.3, fat: 6.1, carbs: 59 },
  "пшено": { calories: 378, protein: 11.0, fat: 4.2, carbs: 73 },
  "булгур": { calories: 342, protein: 12.3, fat: 1.3, carbs: 76 },
  "киноа": { calories: 368, protein: 14.1, fat: 6.1, carbs: 64 },
  "перловка": { calories: 320, protein: 9.3, fat: 1.1, carbs: 67 },
  "манка": { calories: 333, protein: 10.3, fat: 1.0, carbs: 70 },

  // ===== БОБОВЫЕ =====
  "чечевица": { calories: 352, protein: 24, fat: 1.5, carbs: 53 },
  "нут": { calories: 364, protein: 19, fat: 6, carbs: 61 },
  "фасоль красная": { calories: 333, protein: 24, fat: 1.0, carbs: 60 },
  "горох": { calories: 298, protein: 20.5, fat: 2.0, carbs: 49 },

  // ===== ОРЕХИ И СЕМЕЧКИ =====
  "миндаль": { calories: 579, protein: 21, fat: 50, carbs: 22 },
  "грецкий орех": { calories: 654, protein: 15, fat: 65, carbs: 14 },
  "кешью": { calories: 553, protein: 18, fat: 44, carbs: 30 },
  "фисташки": { calories: 562, protein: 20, fat: 45, carbs: 28 },
  "арахис": { calories: 567, protein: 26, fat: 49, carbs: 16 },
  "семечки подсолнечника": { calories: 584, protein: 21, fat: 51, carbs: 20 },
  "тыквенные семечки": { calories: 559, protein: 30, fat: 49, carbs: 11 },

  // ===== МЯСО =====
  "куриная грудка": { calories: 113, protein: 23.6, fat: 1.9, carbs: 0 },
  "куриное бедро": { calories: 177, protein: 20, fat: 10, carbs: 0 },
  "индейка филе": { calories: 114, protein: 24, fat: 2, carbs: 0 },
  "говядина постная": { calories: 187, protein: 20, fat: 12, carbs: 0 },
  "телятина": { calories: 172, protein: 20, fat: 10, carbs: 0 },
  "свинина постная": { calories: 242, protein: 19, fat: 18, carbs: 0 },
  "баранина": { calories: 294, protein: 17, fat: 25, carbs: 0 },
  "крольчатина": { calories: 173, protein: 21, fat: 10, carbs: 0 },
  "конина": { calories: 133, protein: 21, fat: 4, carbs: 0 },
  "печень говяжья": { calories: 135, protein: 20, fat: 3.5, carbs: 4 },

  // ===== РЫБА И МОРЕПРОДУКТЫ =====
  "лосось": { calories: 208, protein: 20, fat: 13, carbs: 0 },
  "форель": { calories: 190, protein: 20, fat: 12, carbs: 0 },
  "тунец": { calories: 132, protein: 28, fat: 1.3, carbs: 0 },
  "треска": { calories: 82, protein: 18, fat: 0.7, carbs: 0 },
  "минтай": { calories: 72, protein: 15.9, fat: 0.9, carbs: 0 },
  "скумбрия": { calories: 205, protein: 19, fat: 14, carbs: 0 },
  "сельдь": { calories: 158, protein: 18, fat: 9, carbs: 0 },
  "креветки": { calories: 99, protein: 24, fat: 0.3, carbs: 0.2 },
  "кальмар": { calories: 92, protein: 18, fat: 2.2, carbs: 3 },
  "мидии": { calories: 86, protein: 12, fat: 2, carbs: 3.7 },

  // ===== ЯЙЦА И МОЛОЧНЫЕ =====
  "яйцо куриное": { calories: 157, protein: 12.7, fat: 11.5, carbs: 0.7 },
  "молоко 2.5%": { calories: 52, protein: 2.8, fat: 2.5, carbs: 4.7 },
  "кефир 2.5%": { calories: 53, protein: 3.0, fat: 2.5, carbs: 4.0 },
  "йогурт натуральный": { calories: 60, protein: 3.5, fat: 3.0, carbs: 4.7 },
  "творог 5%": { calories: 121, protein: 17, fat: 5, carbs: 3 },
  "творог 9%": { calories: 159, protein: 16, fat: 9, carbs: 3 },
  "сметана 15%": { calories: 158, protein: 2.6, fat: 15, carbs: 3 },
  "сыр твёрдый": { calories: 350, protein: 24, fat: 27, carbs: 1 },
  "масло сливочное": { calories: 748, protein: 0.5, fat: 82, carbs: 1 },

  // ===== ХЛЕБ И МАКАРОНЫ =====
  "хлеб белый": { calories: 265, protein: 8, fat: 3.2, carbs: 49 },
  "хлеб ржаной": { calories: 210, protein: 6, fat: 1.3, carbs: 41 },
  "лаваш": { calories: 275, protein: 9, fat: 1.2, carbs: 55 },
  "макароны сухие": { calories: 350, protein: 12, fat: 1.5, carbs: 71 },

  // ===== МАСЛА =====
  "оливковое масло": { calories: 884, protein: 0, fat: 100, carbs: 0 },
  "подсолнечное масло": { calories: 899, protein: 0, fat: 100, carbs: 0 },
  "льняное масло": { calories: 884, protein: 0, fat: 100, carbs: 0 },

  // ===== СЛАДОСТИ =====
  "шоколад молочный": { calories: 535, protein: 7.7, fat: 30, carbs: 59 },
  "шоколад тёмный": { calories: 546, protein: 4.9, fat: 31, carbs: 61 },
  "мёд": { calories: 304, protein: 0.3, fat: 0, carbs: 82 },
  "сахар": { calories: 399, protein: 0, fat: 0, carbs: 100 },
  "печенье овсяное": { calories: 437, protein: 6.5, fat: 14, carbs: 71 },

  // ===== НАПИТКИ =====
  "кофе без сахара": { calories: 2, protein: 0.1, fat: 0, carbs: 0 },
  "чай без сахара": { calories: 1, protein: 0, fat: 0, carbs: 0 },
  "сок апельсиновый": { calories: 45, protein: 0.7, fat: 0.2, carbs: 10 },
  "кока кола": { calories: 42, protein: 0, fat: 0, carbs: 10.6 },
  "минеральная вода": { calories: 0, protein: 0, fat: 0, carbs: 0 }
};