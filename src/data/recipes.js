// recipes.js - our local "database": a plain array of recipe objects.
//
// Fields:
//   id            unique number
//   name          recipe name
//   category      Breakfast | Lunch | Dinner | Snacks | Desserts
//   isVeg         true = vegetarian, false = non-vegetarian
//   emoji         shown on the recipe "picture" tile
//   image         OPTIONAL web link to a photo. If it is missing or fails to load,
//                 the app shows the emoji tile instead, so there is never a broken image.
//   description   one-line summary
//   prepTime      preparation time in minutes
//   cookTime      cooking time in minutes
//   difficulty    Easy | Medium | Hard
//   servings      number of people
//   ingredients   list of text lines
//   steps         list of instructions (in order)
//   popular       true = appears in the "Popular" row on Home
//
// "Recently added" on Home simply shows the recipes with the highest ids.

export const recipes = [
  // ---------------- BREAKFAST ----------------
  {
    id: 1, name: 'Poha', category: 'Breakfast', isVeg: true, emoji: '🍚', popular: true,
    description: 'Light, fluffy flattened rice tempered with mustard seeds, peanuts and turmeric.',
    prepTime: 10, cookTime: 10, difficulty: 'Easy', servings: 2,
    ingredients: ['1.5 cups thick poha (flattened rice)', '1 medium onion, chopped', '1 small potato, finely diced', '2 tbsp roasted peanuts', '1 tsp mustard seeds', '8 curry leaves', '2 green chillies, slit', '1/2 tsp turmeric powder', 'Salt to taste', '2 tbsp oil', 'Lemon juice and coriander to finish'],
    steps: ['Rinse the poha in a sieve under running water for 30 seconds. Drain and let it rest 5 minutes. Sprinkle salt and a pinch of turmeric.', 'Heat oil in a pan. Add mustard seeds and let them pop, then add peanuts, curry leaves and green chillies.', 'Add the potato and onion. Cook on medium heat for 5-6 minutes until the potato is soft.', 'Add turmeric and the soaked poha. Mix gently so the flakes do not break.', 'Cover and steam for 2 minutes. Finish with lemon juice and coriander. Serve hot.'],
  },
  {
    id: 2, name: 'Aloo Paratha', category: 'Breakfast', isVeg: true, emoji: '🫓', popular: true,
    description: 'Whole wheat flatbread stuffed with spiced mashed potatoes, served with curd and pickle.',
    prepTime: 25, cookTime: 20, difficulty: 'Medium', servings: 4,
    ingredients: ['2 cups whole wheat flour (atta)', '3 boiled potatoes, mashed', '1 tsp cumin seeds', '1 tsp coriander powder', '1/2 tsp red chilli powder', '1/2 tsp garam masala', '1 green chilli, chopped', 'Chopped coriander', 'Salt to taste', 'Ghee or oil for cooking', 'Water to knead'],
    steps: ['Knead atta with salt and water into a soft dough. Rest for 15 minutes.', 'Mix mashed potato with cumin, coriander powder, chilli powder, garam masala, green chilli, coriander and salt.', 'Roll a dough ball into a small circle. Put a spoon of filling in the middle and seal the edges like a pouch.', 'Gently flatten and roll the stuffed ball into a paratha, dusting with flour as needed.', 'Cook on a hot tawa, flipping and brushing ghee on both sides until golden spots appear. Serve with curd.'],
  },
  {
    id: 3, name: 'Idli', category: 'Breakfast', isVeg: true, emoji: '⚪', popular: false,
    description: 'Soft steamed rice and lentil cakes, a classic South Indian breakfast.',
    prepTime: 20, cookTime: 15, difficulty: 'Medium', servings: 4,
    ingredients: ['2 cups idli rice', '3/4 cup urad dal (split black gram)', '1/2 tsp fenugreek seeds', 'Salt to taste', 'Water for soaking and grinding', 'Oil to grease the moulds'],
    steps: ['Soak rice, and urad dal with fenugreek seeds, separately for 5-6 hours.', 'Grind the dal into a smooth, fluffy batter. Grind the rice into a slightly coarse batter.', 'Mix both batters with salt. Cover and ferment in a warm place for 8-10 hours until it rises.', 'Grease the idli moulds and pour in the batter without stirring too much.', 'Steam for 12-15 minutes. Rest 2 minutes before removing. Serve with sambar and coconut chutney.'],
  },
  {
    id: 4, name: 'Masala Dosa', category: 'Breakfast', isVeg: true, emoji: '🌯', popular: true,
    description: 'Crisp golden dosa filled with a spiced potato masala.',
    prepTime: 20, cookTime: 25, difficulty: 'Hard', servings: 4,
    ingredients: ['3 cups dosa batter (fermented rice + urad dal)', '4 boiled potatoes, roughly mashed', '1 onion, sliced', '1 tsp mustard seeds', '1 tsp chana dal', '8 curry leaves', '1/2 tsp turmeric powder', '1 green chilli, chopped', '1 tsp ginger, grated', 'Salt to taste', 'Oil or ghee'],
    steps: ['For the masala: heat oil, add mustard seeds, chana dal, curry leaves, green chilli and ginger.', 'Add the onion and cook until soft. Add turmeric, potatoes, salt and a splash of water. Mix well and set aside.', 'Heat a flat pan and wipe it with a little oil. Pour a ladle of batter in the centre.', 'Spread quickly in circles to make a thin round. Drizzle oil around the edges.', 'Cook until golden and crisp. Place the masala in the middle, fold and serve with chutney and sambar.'],
  },
  {
    id: 5, name: 'Upma', category: 'Breakfast', isVeg: true, emoji: '🥣', popular: false,
    description: 'Savoury semolina porridge with vegetables and a mustard seed tempering.',
    prepTime: 10, cookTime: 15, difficulty: 'Easy', servings: 3,
    ingredients: ['1 cup semolina (rava)', '1 onion, chopped', '1/4 cup mixed vegetables (carrot, peas, beans)', '1 tsp mustard seeds', '1 tsp urad dal', '8 curry leaves', '1 green chilli, chopped', '2.5 cups hot water', 'Salt to taste', '2 tbsp oil or ghee'],
    steps: ['Dry roast the semolina on low heat for 3-4 minutes until fragrant. Set aside.', 'Heat oil. Add mustard seeds, urad dal, curry leaves and green chilli.', 'Add onion and vegetables. Cook for 4-5 minutes.', 'Pour in the hot water and salt. When it boils, add the semolina slowly while stirring to avoid lumps.', 'Cover and cook on low heat for 3 minutes. Serve hot with a squeeze of lemon.'],
  },
  {
    id: 6, name: 'Egg Bhurji', category: 'Breakfast', isVeg: false, emoji: '🍳', popular: false,
    description: 'Indian-style spiced scrambled eggs with onion, tomato and green chilli.',
    prepTime: 10, cookTime: 10, difficulty: 'Easy', servings: 2,
    ingredients: ['4 eggs', '1 onion, finely chopped', '1 tomato, finely chopped', '1 green chilli, chopped', '1/2 tsp ginger-garlic paste', '1/2 tsp turmeric powder', '1/2 tsp red chilli powder', 'Salt to taste', 'Chopped coriander', '2 tbsp oil'],
    steps: ['Heat oil and sauté the onion, green chilli and ginger-garlic paste until the onion is soft.', 'Add the tomato, turmeric, chilli powder and salt. Cook for 3 minutes until mushy.', 'Beat the eggs lightly and pour them into the pan.', 'Stir continuously on medium heat for 2-3 minutes until the eggs are scrambled and set.', 'Top with coriander and serve with bread or paratha.'],
  },
  {
    id: 7, name: 'Besan Chilla', category: 'Breakfast', isVeg: true, emoji: '🥞', popular: false,
    description: 'Savoury gram flour pancakes with onion, tomato and spices.',
    prepTime: 10, cookTime: 15, difficulty: 'Easy', servings: 2,
    ingredients: ['1 cup besan (gram flour)', '1 small onion, finely chopped', '1 small tomato, finely chopped', '1 green chilli, chopped', '1/2 tsp cumin seeds', '1/4 tsp turmeric powder', '1/2 tsp red chilli powder', 'Salt to taste', 'Chopped coriander', 'Water to make batter', 'Oil for cooking'],
    steps: ['Mix besan, spices and salt in a bowl. Add water slowly and whisk to a smooth, pourable batter.', 'Stir in the onion, tomato, green chilli and coriander.', 'Heat a non-stick pan and brush with oil. Pour a ladle of batter and spread it thin.', 'Cook on medium heat for 2 minutes, drizzle oil on the edges, flip and cook the other side until golden.', 'Serve hot with green chutney or ketchup.'],
  },

  // ---------------- LUNCH ----------------
  {
    id: 8, name: 'Dal Tadka', category: 'Lunch', isVeg: true, emoji: '🍲', popular: true,
    description: 'Yellow lentils cooked until creamy and finished with a sizzling garlic-cumin tadka.',
    prepTime: 10, cookTime: 30, difficulty: 'Easy', servings: 4,
    ingredients: ['1 cup toor dal (split pigeon peas)', '1 tomato, chopped', '1 onion, chopped', '1/2 tsp turmeric powder', 'Salt to taste', '3 cups water', 'For tadka: 2 tbsp ghee', '1 tsp cumin seeds', '4 garlic cloves, sliced', '2 dried red chillies', '1/2 tsp red chilli powder', 'Coriander to garnish'],
    steps: ['Wash the dal and pressure cook with water, turmeric, salt and tomato for 4-5 whistles until very soft.', 'Whisk the cooked dal until smooth. Add a little hot water if it is too thick.', 'Heat ghee in a small pan. Add cumin seeds, then garlic and dried red chillies.', 'When the garlic turns golden, add the onion and cook until brown. Turn off the heat and add chilli powder.', 'Pour the tadka over the dal, cover for a minute, garnish with coriander and serve with rice.'],
  },
  {
    id: 9, name: 'Veg Pulao', category: 'Lunch', isVeg: true, emoji: '🍚', popular: false,
    description: 'Fragrant basmati rice cooked with mixed vegetables and whole spices.',
    prepTime: 15, cookTime: 20, difficulty: 'Easy', servings: 4,
    ingredients: ['1.5 cups basmati rice', '1 cup mixed vegetables (carrot, peas, beans)', '1 onion, sliced', '1 bay leaf', '2 cloves', '1 small cinnamon stick', '2 green cardamoms', '1 tsp cumin seeds', '1 tsp ginger-garlic paste', '3 cups water', 'Salt to taste', '2 tbsp ghee or oil'],
    steps: ['Wash the rice and soak for 20 minutes. Drain.', 'Heat ghee in a pot. Add cumin seeds, bay leaf, cloves, cinnamon and cardamom.', 'Add the onion and ginger-garlic paste. Cook until golden.', 'Add the vegetables and rice. Stir gently for 1 minute.', 'Add water and salt. Bring to a boil, cover and cook on low heat for 12-15 minutes. Rest 5 minutes, fluff with a fork.'],
  },
  {
    id: 10, name: 'Chole', category: 'Lunch', isVeg: true, emoji: '🫘', popular: true,
    description: 'Spicy chickpea curry in a rich onion-tomato gravy, perfect with bhature or rice.',
    prepTime: 15, cookTime: 40, difficulty: 'Medium', servings: 4,
    ingredients: ['1.5 cups dried chickpeas (soaked overnight)', '2 onions, finely chopped', '2 tomatoes, pureed', '1 tbsp ginger-garlic paste', '1 tbsp chole masala', '1 tsp cumin seeds', '1 tsp coriander powder', '1/2 tsp turmeric powder', '1 tsp red chilli powder', '1 tea bag (optional, for colour)', 'Salt to taste', '3 tbsp oil', 'Coriander to garnish'],
    steps: ['Pressure cook the soaked chickpeas with salt (and the tea bag) for 6-7 whistles until soft.', 'Heat oil, add cumin seeds, then the onions. Cook until deep golden brown.', 'Add ginger-garlic paste and cook 1 minute. Add the tomato puree and cook until oil separates.', 'Add turmeric, coriander powder, chilli powder and chole masala. Cook for 2 minutes.', 'Add the chickpeas with their liquid. Simmer 15 minutes, mashing a few chickpeas to thicken. Garnish with coriander.'],
  },
  {
    id: 11, name: 'Rajma Chawal', category: 'Lunch', isVeg: true, emoji: '🍛', popular: true,
    description: 'Comforting red kidney bean curry served over steamed rice.',
    prepTime: 15, cookTime: 45, difficulty: 'Medium', servings: 4,
    ingredients: ['1 cup rajma (kidney beans), soaked overnight', '2 onions, chopped', '2 tomatoes, pureed', '1 tbsp ginger-garlic paste', '1 tsp cumin seeds', '1 tsp coriander powder', '1/2 tsp turmeric powder', '1 tsp red chilli powder', '1 tsp garam masala', 'Salt to taste', '3 tbsp oil', '2 cups cooked basmati rice to serve'],
    steps: ['Pressure cook the soaked rajma with salt and enough water for 7-8 whistles until very soft.', 'Heat oil, add cumin seeds and the onions. Cook until golden.', 'Add ginger-garlic paste, then tomato puree. Cook until the oil separates.', 'Add turmeric, coriander powder and chilli powder. Mix well.', 'Add the cooked rajma with its water. Simmer 15-20 minutes until thick. Add garam masala and serve over hot rice.'],
  },
  {
    id: 12, name: 'Palak Paneer', category: 'Lunch', isVeg: true, emoji: '🥬', popular: true,
    description: 'Soft paneer cubes in a smooth, mildly spiced spinach gravy.',
    prepTime: 15, cookTime: 20, difficulty: 'Medium', servings: 3,
    ingredients: ['250 g spinach (palak)', '200 g paneer, cubed', '1 onion, chopped', '1 tomato, chopped', '3 garlic cloves', '1 inch ginger', '2 green chillies', '1 tsp cumin seeds', '1/2 tsp garam masala', '2 tbsp cream (optional)', 'Salt to taste', '2 tbsp oil or butter'],
    steps: ['Blanch the spinach in boiling water for 2 minutes, then move to cold water. Blend with green chillies into a smooth puree.', 'Heat oil and add cumin seeds. Add onion, garlic and ginger and cook until golden.', 'Add the tomato and cook until soft.', 'Pour in the spinach puree, add salt and simmer for 5 minutes.', 'Add the paneer and garam masala. Cook for 3 minutes, stir in the cream and serve with roti.'],
  },
  {
    id: 13, name: 'Aloo Gobi', category: 'Lunch', isVeg: true, emoji: '🥔', popular: false,
    description: 'A dry curry of potatoes and cauliflower with turmeric, cumin and ginger.',
    prepTime: 15, cookTime: 25, difficulty: 'Easy', servings: 4,
    ingredients: ['1 small cauliflower, cut into florets', '2 potatoes, cubed', '1 onion, chopped', '1 tomato, chopped', '1 tsp ginger, grated', '1 tsp cumin seeds', '1/2 tsp turmeric powder', '1 tsp coriander powder', '1/2 tsp red chilli powder', '1/2 tsp garam masala', 'Salt to taste', '3 tbsp oil', 'Coriander to garnish'],
    steps: ['Heat oil and add cumin seeds. Add the onion and ginger and cook until soft.', 'Add the tomato and spices (turmeric, coriander powder, chilli powder, salt). Cook 3 minutes.', 'Add potatoes and cauliflower. Mix so the vegetables get coated in masala.', 'Cover and cook on low heat for 15 minutes, stirring now and then, until both vegetables are tender.', 'Sprinkle garam masala and coriander. Serve with roti.'],
  },
  {
    id: 14, name: 'Chicken Curry', category: 'Lunch', isVeg: false, emoji: '🍗', popular: false,
    description: 'Home-style chicken curry in a spiced onion-tomato gravy.',
    prepTime: 20, cookTime: 35, difficulty: 'Medium', servings: 4,
    ingredients: ['500 g chicken pieces, with bone', '2 onions, finely chopped', '2 tomatoes, chopped', '1 tbsp ginger-garlic paste', '1/2 cup curd (yoghurt)', '1 tsp turmeric powder', '1 tbsp coriander powder', '1 tsp red chilli powder', '1 tsp garam masala', 'Salt to taste', '3 tbsp oil', 'Coriander to garnish'],
    steps: ['Marinate the chicken with curd, turmeric, chilli powder and salt for 20 minutes.', 'Heat oil and cook the onions until golden brown. Add ginger-garlic paste and cook 1 minute.', 'Add the tomatoes and coriander powder. Cook until soft and the oil separates.', 'Add the chicken with the marinade. Cook on high heat for 5 minutes, then add 1 cup water.', 'Cover and simmer on low heat for 20 minutes until the chicken is cooked through. Add garam masala and coriander.'],
  },

  // ---------------- DINNER ----------------
  {
    id: 15, name: 'Paneer Butter Masala', category: 'Dinner', isVeg: true, emoji: '🧈', popular: true,
    description: 'Paneer cubes simmered in a creamy, buttery tomato gravy.',
    prepTime: 15, cookTime: 25, difficulty: 'Medium', servings: 4,
    ingredients: ['250 g paneer, cubed', '4 ripe tomatoes, chopped', '1 onion, chopped', '10 cashews', '1 tbsp ginger-garlic paste', '1 tsp red chilli powder', '1 tsp kasuri methi (dried fenugreek)', '1/2 tsp garam masala', '3 tbsp butter', '1/4 cup cream', '1 tsp sugar', 'Salt to taste'],
    steps: ['Boil the tomatoes, onion and cashews in water for 8 minutes. Cool and blend into a smooth puree.', 'Heat 2 tbsp butter. Add ginger-garlic paste and cook for 1 minute.', 'Pour in the puree, add chilli powder, salt and sugar. Simmer for 10 minutes, stirring.', 'Add the paneer, kasuri methi (crushed between palms) and garam masala. Cook 3 minutes.', 'Stir in cream and the remaining butter. Serve with naan or roti.'],
  },
  {
    id: 16, name: 'Veg Biryani', category: 'Dinner', isVeg: true, emoji: '🍛', popular: true,
    description: 'Layered basmati rice and spiced vegetables, slow-cooked with saffron and fried onions.',
    prepTime: 30, cookTime: 40, difficulty: 'Hard', servings: 4,
    ingredients: ['1.5 cups basmati rice', '2 cups mixed vegetables (carrot, beans, peas, cauliflower)', '1/2 cup curd', '2 onions, thinly sliced and fried', '1 tbsp ginger-garlic paste', '1 tsp biryani masala', '1/2 tsp turmeric powder', '1 tsp red chilli powder', 'Whole spices: bay leaf, 3 cloves, 1 cinnamon stick, 3 cardamoms', 'A pinch of saffron in 2 tbsp warm milk', 'Mint and coriander leaves', 'Salt to taste', 'Ghee or oil'],
    steps: ['Soak the rice for 30 minutes. Boil it in salted water with whole spices until 70% cooked. Drain.', 'Mix the vegetables with curd, ginger-garlic paste, turmeric, chilli powder, biryani masala and salt. Marinate 15 minutes.', 'Cook the marinated vegetables in a heavy pot for 8-10 minutes until half done.', 'Layer the rice over the vegetables. Top with fried onions, mint, coriander, ghee and saffron milk.', 'Cover tightly and cook on the lowest heat for 20 minutes. Rest 5 minutes and mix gently before serving with raita.'],
  },
  {
    id: 17, name: 'Butter Chicken', category: 'Dinner', isVeg: false, emoji: '🍗', popular: true,
    description: 'Tender tandoori-style chicken in a rich, creamy tomato and butter sauce.',
    prepTime: 30, cookTime: 35, difficulty: 'Hard', servings: 4,
    ingredients: ['500 g boneless chicken, cubed', '1/2 cup curd', '1 tbsp ginger-garlic paste', '1 tsp red chilli powder', '1 tsp garam masala', '4 tomatoes, pureed', '3 tbsp butter', '1/4 cup cream', '1 tsp kasuri methi', '1 tsp sugar', 'Salt to taste', '1 tbsp oil'],
    steps: ['Marinate the chicken with curd, half the ginger-garlic paste, chilli powder, garam masala and salt for at least 1 hour.', 'Pan-fry or grill the chicken in oil until browned and cooked. Set aside.', 'Melt butter in a pan. Add the remaining ginger-garlic paste, then the tomato puree. Simmer 12-15 minutes until thick.', 'Add salt, sugar and kasuri methi. For a smooth sauce, blend and return to the pan.', 'Add the chicken and simmer 5 minutes. Stir in the cream. Serve with naan.'],
  },
  {
    id: 18, name: 'Chicken Biryani', category: 'Dinner', isVeg: false, emoji: '🍗', popular: false,
    description: 'Aromatic layered rice and marinated chicken, cooked on dum.',
    prepTime: 40, cookTime: 50, difficulty: 'Hard', servings: 5,
    ingredients: ['700 g chicken pieces', '2 cups basmati rice', '1 cup curd', '3 onions, sliced and fried', '2 tbsp ginger-garlic paste', '2 tbsp biryani masala', '1 tsp red chilli powder', '1/2 tsp turmeric powder', 'Whole spices: bay leaf, cloves, cinnamon, cardamom', 'Saffron soaked in 1/4 cup warm milk', 'Mint and coriander leaves', 'Salt to taste', '4 tbsp ghee'],
    steps: ['Marinate the chicken with curd, ginger-garlic paste, masala, chilli powder, turmeric, half the fried onions, mint and salt for 2 hours.', 'Soak the rice for 30 minutes. Boil with whole spices and salt until 70% cooked, then drain.', 'Spread the marinated chicken in a heavy-bottomed pot.', 'Layer the rice on top. Add the remaining fried onions, herbs, ghee and saffron milk.', 'Seal the lid and cook on high heat for 5 minutes, then on the lowest heat for 35 minutes. Rest 10 minutes before opening.'],
  },
  {
    id: 19, name: 'Egg Curry', category: 'Dinner', isVeg: false, emoji: '🥚', popular: false,
    description: 'Boiled eggs simmered in a tangy, spiced onion-tomato masala.',
    prepTime: 15, cookTime: 25, difficulty: 'Easy', servings: 3,
    ingredients: ['6 eggs, hard-boiled and peeled', '2 onions, finely chopped', '2 tomatoes, chopped', '1 tbsp ginger-garlic paste', '1/2 tsp turmeric powder', '1 tsp red chilli powder', '1 tbsp coriander powder', '1/2 tsp garam masala', 'Salt to taste', '3 tbsp oil', 'Coriander to garnish'],
    steps: ['Make 2-3 small cuts on each boiled egg. Lightly fry them in a little oil until the surface is golden. Set aside.', 'In the same pan, cook the onions until brown. Add ginger-garlic paste and cook 1 minute.', 'Add tomatoes, turmeric, chilli powder, coriander powder and salt. Cook until the oil separates.', 'Add 1 cup water and bring to a boil. Add the eggs and simmer for 8 minutes.', 'Sprinkle garam masala and coriander. Serve with rice or roti.'],
  },
  {
    id: 20, name: 'Fish Curry', category: 'Dinner', isVeg: false, emoji: '🐟', popular: false,
    description: 'Coconut-based fish curry with a tangy tamarind kick.',
    prepTime: 20, cookTime: 25, difficulty: 'Medium', servings: 4,
    ingredients: ['500 g fish steaks (rohu, surmai or similar)', '1 cup grated coconut', '1 onion, chopped', '1 tomato, chopped', '1 tbsp tamarind pulp', '1 tsp turmeric powder', '2 tsp red chilli powder', '1 tbsp coriander powder', '1 tsp mustard seeds', '8 curry leaves', 'Salt to taste', '3 tbsp oil'],
    steps: ['Rub the fish with turmeric and salt and keep aside for 15 minutes.', 'Grind the coconut with half the onion and a little water into a smooth paste.', 'Heat oil, add mustard seeds and curry leaves. Add the remaining onion and tomato and cook until soft.', 'Add chilli powder, coriander powder and the coconut paste. Add 1.5 cups water and the tamarind. Simmer 8 minutes.', 'Gently add the fish. Cook on low heat for 8-10 minutes without stirring too much. Serve with rice.'],
  },
  {
    id: 21, name: 'Baingan Bharta', category: 'Dinner', isVeg: true, emoji: '🍆', popular: false,
    description: 'Smoky roasted aubergine mashed and cooked with onion, tomato and spices.',
    prepTime: 15, cookTime: 30, difficulty: 'Medium', servings: 3,
    ingredients: ['1 large aubergine (baingan)', '1 onion, chopped', '2 tomatoes, chopped', '1 tsp ginger-garlic paste', '2 green chillies, chopped', '1 tsp cumin seeds', '1/2 tsp turmeric powder', '1 tsp coriander powder', '1/2 tsp red chilli powder', 'Salt to taste', '2 tbsp oil', 'Coriander to garnish'],
    steps: ['Rub the aubergine with oil. Roast it directly over a gas flame (or in a hot oven) until the skin is charred and the inside is soft.', 'Cool, peel off the skin and mash the flesh.', 'Heat oil, add cumin seeds, onion, green chillies and ginger-garlic paste. Cook until golden.', 'Add tomatoes and spices. Cook until soft and mushy.', 'Add the mashed aubergine and salt. Cook for 5 minutes, garnish with coriander and serve with roti.'],
  },
  {
    id: 22, name: 'Vegetable Khichdi', category: 'Dinner', isVeg: true, emoji: '🥘', popular: false,
    description: 'A comforting one-pot meal of rice, moong dal and vegetables.',
    prepTime: 10, cookTime: 25, difficulty: 'Easy', servings: 3,
    ingredients: ['1/2 cup rice', '1/2 cup yellow moong dal', '1/2 cup chopped vegetables (carrot, peas, beans)', '1 tsp cumin seeds', '1/2 tsp turmeric powder', '1 tsp ginger, grated', '4 cups water', 'Salt to taste', '1 tbsp ghee', 'A pinch of asafoetida (hing)'],
    steps: ['Wash the rice and dal together and drain.', 'In a pressure cooker, heat ghee. Add cumin seeds and hing, then ginger.', 'Add vegetables, rice, dal, turmeric and salt. Mix for 1 minute.', 'Add water and pressure cook for 3-4 whistles until soft and mushy.', 'Serve hot with a spoon of ghee, curd and papad.'],
  },

  // ---------------- SNACKS ----------------
  {
    id: 23, name: 'Samosa', category: 'Snacks', isVeg: true, emoji: '🥟', popular: true,
    description: 'Crispy fried pastry triangles filled with spiced potatoes and peas.',
    prepTime: 40, cookTime: 25, difficulty: 'Hard', servings: 6,
    ingredients: ['2 cups maida (all-purpose flour)', '4 tbsp oil (for the dough)', '1/2 tsp ajwain (carom seeds)', '3 boiled potatoes, mashed', '1/2 cup green peas', '1 tsp cumin seeds', '1 tsp ginger, grated', '1 tsp coriander powder', '1/2 tsp garam masala', '1/2 tsp amchur (dry mango powder)', '1/2 tsp red chilli powder', 'Salt to taste', 'Oil for deep frying'],
    steps: ['Mix maida, ajwain, salt and 4 tbsp oil. Add water gradually and knead a stiff dough. Rest 30 minutes.', 'For the filling, heat 1 tbsp oil, add cumin, ginger and peas. Add the potatoes and all spices. Mix well and cool.', 'Divide the dough into balls. Roll each into an oval and cut in half to get two semicircles.', 'Fold each half into a cone, fill with the potato mixture and seal the edge with a little water.', 'Deep fry on low-medium heat for 10-12 minutes until golden and crisp. Serve with green chutney.'],
  },
  {
    id: 24, name: 'Dhokla', category: 'Snacks', isVeg: true, emoji: '🟨', popular: true,
    description: 'Soft, spongy steamed gram flour cake from Gujarat, topped with a mustard tempering.',
    prepTime: 15, cookTime: 20, difficulty: 'Medium', servings: 4,
    ingredients: ['1 cup besan (gram flour)', '1/4 cup sour curd', '1 tsp ginger-green chilli paste', '1/2 tsp turmeric powder', '1 tsp sugar', '1 tsp Eno fruit salt', 'Salt to taste', 'For tempering: 1 tbsp oil, 1 tsp mustard seeds, 6 curry leaves, 2 green chillies, 1/4 cup water', 'Chopped coriander'],
    steps: ['Whisk besan, curd, ginger-chilli paste, turmeric, sugar, salt and about 3/4 cup water into a smooth batter. Rest 10 minutes.', 'Grease a steaming plate and boil water in the steamer.', 'Just before steaming, add Eno to the batter and mix gently. It will froth up.', 'Pour into the plate and steam for 15 minutes. Check with a toothpick - it should come out clean.', 'Heat oil, add mustard seeds, curry leaves and chillies with 1/4 cup water. Pour over the dhokla, cut into squares and add coriander.'],
  },
  {
    id: 25, name: 'Pav Bhaji', category: 'Snacks', isVeg: true, emoji: '🍞', popular: true,
    description: 'Buttery mashed vegetable curry served with toasted pav buns.',
    prepTime: 20, cookTime: 30, difficulty: 'Medium', servings: 4,
    ingredients: ['2 potatoes', '1 cup cauliflower florets', '1/2 cup peas', '1 carrot', '2 tomatoes, chopped', '1 onion, chopped', '1 capsicum, chopped', '1 tbsp ginger-garlic paste', '2 tbsp pav bhaji masala', '1 tsp red chilli powder', 'Salt to taste', '3 tbsp butter', '8 pav buns', 'Lemon and chopped onion to serve'],
    steps: ['Boil the potatoes, cauliflower, peas and carrot until soft. Mash roughly.', 'Heat 2 tbsp butter. Cook the onion and capsicum until soft. Add ginger-garlic paste and tomatoes.', 'Add pav bhaji masala, chilli powder and salt. Cook until the tomatoes break down.', 'Add the mashed vegetables and a little water. Mash further and simmer for 10 minutes.', 'Toast the pav buns in butter on a tawa. Serve the bhaji hot, topped with butter, onion and a squeeze of lemon.'],
  },
  {
    id: 26, name: 'Veg Pakora', category: 'Snacks', isVeg: true, emoji: '🧆', popular: false,
    description: 'Crunchy mixed vegetable fritters in a spiced gram flour batter.',
    prepTime: 15, cookTime: 15, difficulty: 'Easy', servings: 4,
    ingredients: ['1 cup besan (gram flour)', '1 onion, sliced', '1 potato, thinly sliced', '1/2 cup spinach leaves, chopped', '1 green chilli, chopped', '1/2 tsp ajwain', '1 tsp red chilli powder', '1/2 tsp turmeric powder', 'Salt to taste', 'Water as needed', 'Oil for deep frying'],
    steps: ['Mix besan, ajwain, spices and salt. Add water slowly to make a thick batter.', 'Add the onion, potato, spinach and green chilli. Mix so the vegetables are coated.', 'Heat oil on medium heat.', 'Drop spoonfuls of the mixture into the oil and fry for 4-5 minutes, turning, until golden and crisp.', 'Drain on paper and serve hot with chutney and tea.'],
  },
  {
    id: 27, name: 'Bhel Puri', category: 'Snacks', isVeg: true, emoji: '🥗', popular: false,
    description: 'Tangy, crunchy street snack of puffed rice, sev, chutneys and chopped vegetables.',
    prepTime: 15, cookTime: 0, difficulty: 'Easy', servings: 2,
    ingredients: ['3 cups puffed rice (murmura)', '1/2 cup sev', '1 small onion, finely chopped', '1 small tomato, finely chopped', '1 boiled potato, diced', '2 tbsp tamarind chutney', '2 tbsp green chutney', '1 tbsp raw mango, chopped (optional)', 'Chopped coriander', 'Chaat masala and salt to taste', 'A few crushed puris'],
    steps: ['In a large bowl, combine puffed rice, onion, tomato and potato.', 'Add the tamarind chutney, green chutney, chaat masala and salt.', 'Toss quickly and gently so the puffed rice stays crunchy.', 'Top with sev, crushed puris and coriander.', 'Serve immediately, before it turns soggy.'],
  },

  // ---------------- DESSERTS ----------------
  {
    id: 28, name: 'Gulab Jamun', category: 'Desserts', isVeg: true, emoji: '🍮', popular: true,
    description: 'Soft milk-solid dumplings fried golden and soaked in cardamom sugar syrup.',
    prepTime: 20, cookTime: 30, difficulty: 'Hard', servings: 6,
    ingredients: ['1 cup milk powder', '1/4 cup maida (all-purpose flour)', '1/4 tsp baking soda', '2 tbsp ghee', '4-5 tbsp milk to knead', 'Oil or ghee for frying', 'For syrup: 1.5 cups sugar', '1.5 cups water', '3 cardamoms, crushed', 'A few saffron strands'],
    steps: ['Boil sugar, water, cardamom and saffron for 8 minutes until slightly sticky. Keep warm.', 'Mix milk powder, maida, baking soda and ghee. Add milk a spoon at a time and make a very soft dough. Do not over-knead.', 'Make small, smooth, crack-free balls (they will double in size).', 'Fry on the lowest heat, turning often, for 8-10 minutes until deep golden brown.', 'Drop the hot jamuns into warm syrup and soak for at least 1 hour before serving.'],
  },
  {
    id: 29, name: 'Kheer', category: 'Desserts', isVeg: true, emoji: '🥛', popular: true,
    description: 'Creamy rice pudding simmered in milk with cardamom, nuts and saffron.',
    prepTime: 10, cookTime: 45, difficulty: 'Easy', servings: 4,
    ingredients: ['1/4 cup basmati rice', '1 litre full-fat milk', '1/3 cup sugar', '3 cardamoms, crushed', 'A pinch of saffron', '2 tbsp chopped almonds and pistachios', '1 tbsp raisins'],
    steps: ['Wash the rice and soak for 20 minutes. Drain.', 'Boil the milk in a heavy pan, then reduce the heat and add the rice.', 'Simmer for 30-35 minutes, stirring often so the bottom does not stick, until the rice is soft and the milk thickens.', 'Add the sugar, cardamom, saffron, nuts and raisins. Cook 5 more minutes.', 'Serve warm or chilled.'],
  },
  {
    id: 30, name: 'Suji Halwa', category: 'Desserts', isVeg: true, emoji: '🍯', popular: false,
    description: 'Quick semolina pudding roasted in ghee and sweetened with sugar syrup.',
    prepTime: 5, cookTime: 15, difficulty: 'Easy', servings: 4,
    ingredients: ['1 cup semolina (suji)', '1/2 cup ghee', '3/4 cup sugar', '2.5 cups water', '3 cardamoms, crushed', '2 tbsp chopped nuts', '1 tbsp raisins'],
    steps: ['Heat the water with the sugar and cardamom until the sugar dissolves. Keep it hot.', 'In another pan, melt the ghee and roast the semolina on low heat for 8-10 minutes until golden and fragrant.', 'Add nuts and raisins and stir for 1 minute.', 'Carefully pour in the hot syrup (it will splutter) and stir continuously.', 'Cook until the halwa thickens and leaves the sides of the pan. Serve warm.'],
  },
  {
    id: 31, name: 'Gajar Halwa', category: 'Desserts', isVeg: true, emoji: '🥕', popular: false,
    description: 'Slow-cooked grated carrots in milk, ghee and sugar with dry fruits.',
    prepTime: 20, cookTime: 50, difficulty: 'Medium', servings: 5,
    ingredients: ['1 kg carrots, grated', '1 litre full-fat milk', '3/4 cup sugar', '1/4 cup ghee', '4 cardamoms, crushed', '2 tbsp cashews and almonds, chopped', '1 tbsp raisins'],
    steps: ['Heat ghee in a heavy pan and cook the grated carrot for 5-6 minutes.', 'Add the milk and cook on medium heat, stirring often, until the milk reduces and is almost absorbed (about 35 minutes).', 'Add the sugar and cardamom. The mixture will turn wet; keep cooking until the moisture dries up.', 'Add the nuts and raisins and stir for 3-4 minutes.', 'Serve warm, topped with extra nuts.'],
  },
];
