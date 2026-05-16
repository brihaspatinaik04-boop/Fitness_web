'use strict';

/**
 * data/foods.js
 * Shared by M1 (nutrition routes) and M3 (frontend calorie tracker).
 * Export: FOOD_DB — 20 common foods with macros per 100g.
 *
 * All values are per 100g of the food item.
 * kcalPer100g, protein (g), carbs (g), fats (g)
 */

const FOOD_DB = [
  {
    id: 1,
    name: 'Eggs',
    kcalPer100g: 155,
    protein: 13.0,
    carbs: 1.1,
    fats: 11.0,
  },
  {
    id: 2,
    name: 'Banana',
    kcalPer100g: 89,
    protein: 1.1,
    carbs: 22.8,
    fats: 0.3,
  },
  {
    id: 3,
    name: 'Chicken Breast',
    kcalPer100g: 165,
    protein: 31.0,
    carbs: 0.0,
    fats: 3.6,
  },
  {
    id: 4,
    name: 'Rice',
    kcalPer100g: 130,
    protein: 2.7,
    carbs: 28.2,
    fats: 0.3,
  },
  {
    id: 5,
    name: 'Oats',
    kcalPer100g: 389,
    protein: 16.9,
    carbs: 66.3,
    fats: 6.9,
  },
  {
    id: 6,
    name: 'Whole Milk',
    kcalPer100g: 61,
    protein: 3.2,
    carbs: 4.8,
    fats: 3.3,
  },
  {
    id: 7,
    name: 'Almonds',
    kcalPer100g: 579,
    protein: 21.2,
    carbs: 21.6,
    fats: 49.9,
  },
  {
    id: 8,
    name: 'Apple',
    kcalPer100g: 52,
    protein: 0.3,
    carbs: 13.8,
    fats: 0.2,
  },
  {
    id: 9,
    name: 'Brown Bread',
    kcalPer100g: 247,
    protein: 9.0,
    carbs: 41.4,
    fats: 3.5,
  },
  {
    id: 10,
    name: 'Avocado',
    kcalPer100g: 160,
    protein: 2.0,
    carbs: 8.5,
    fats: 14.7,
  },
  {
    id: 11,
    name: 'Cottage Cheese',
    kcalPer100g: 98,
    protein: 11.1,
    carbs: 3.4,
    fats: 4.3,
  },
  {
    id: 12,
    name: 'Whey Protein',
    kcalPer100g: 370,
    protein: 75.0,
    carbs: 9.0,
    fats: 5.0,
  },
  {
    id: 13,
    name: 'Sweet Potato',
    kcalPer100g: 86,
    protein: 1.6,
    carbs: 20.1,
    fats: 0.1,
  },
  {
    id: 14,
    name: 'Salmon',
    kcalPer100g: 208,
    protein: 20.0,
    carbs: 0.0,
    fats: 13.0,
  },
  {
    id: 15,
    name: 'Broccoli',
    kcalPer100g: 34,
    protein: 2.8,
    carbs: 6.6,
    fats: 0.4,
  },
  {
    id: 16,
    name: 'Peanut Butter',
    kcalPer100g: 588,
    protein: 25.0,
    carbs: 20.0,
    fats: 50.0,
  },
  {
    id: 17,
    name: 'Tuna',
    kcalPer100g: 132,
    protein: 29.0,
    carbs: 0.0,
    fats: 1.3,
  },
  {
    id: 18,
    name: 'Orange',
    kcalPer100g: 47,
    protein: 0.9,
    carbs: 11.8,
    fats: 0.1,
  },
  {
    id: 19,
    name: 'Curd',
    kcalPer100g: 61,
    protein: 3.5,
    carbs: 4.7,
    fats: 3.3,
  },
  {
    id: 20,
    name: 'Red Lentils',
    kcalPer100g: 116,
    protein: 9.0,
    carbs: 20.1,
    fats: 0.4,
  },
];

module.exports = { FOOD_DB };
