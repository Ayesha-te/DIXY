import margheritaPizza from "@/assets/margherita-pizza.jpg";
import veggiePizza from "@/assets/veggie-pizza.jpg";
import chickenWings from "@/assets/chicken-wings.jpg";
import veggieBurger from "@/assets/veggie-burger.jpg";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  variants: {
    size: string;
    price: number;
  }[];
}

export const menuData: Record<string, MenuItem[]> = {
  "Pizzas": [
    {
      id: "margherita",
      name: "Margherita Pizza",
      description: "Tomato sauce, herbs & 100% mozzarella cheese",
      image: margheritaPizza,
      variants: [
        { size: '12" Margherita Pizza', price: 8.60 },
        { size: '10" Margherita Pizza', price: 6.90 },
        { size: '7" Margherita Pizza', price: 5.15 },
      ],
    },
    {
      id: "veggie-supreme",
      name: "Veggie Supreme Pizza",
      description: "Red onions, green peppers, sweet corn & mushrooms",
      image: veggiePizza,
      variants: [
        { size: '12" Veggie Supreme Pizza', price: 10.90 },
        { size: '10" Veggie Supreme Pizza', price: 8.90 },
        { size: '7" Veggie Supreme Pizza', price: 6.90 },
      ],
    },
    {
      id: "pepperoni",
      name: "Pepperoni Pizza",
      description: "Tomato sauce, mozzarella cheese & pepperoni",
      image: margheritaPizza,
      variants: [
        { size: '12" Pepperoni Pizza', price: 9.90 },
        { size: '10" Pepperoni Pizza', price: 7.90 },
        { size: '7" Pepperoni Pizza', price: 6.15 },
      ],
    },
    {
      id: "hawaiian",
      name: "Hawaiian Pizza",
      description: "Tomato sauce, mozzarella cheese, ham & pineapple",
      image: veggiePizza,
      variants: [
        { size: '12" Hawaiian Pizza', price: 10.60 },
        { size: '10" Hawaiian Pizza', price: 8.60 },
        { size: '7" Hawaiian Pizza', price: 6.85 },
      ],
    },
  ],
  "Garlic Bread": [
    {
      id: "garlic-bread",
      name: "Garlic Bread",
      description: "Fresh baked garlic bread with herbs",
      image: "",
      variants: [
        { size: '12" Garlic Bread', price: 7.45 },
        { size: '10" Garlic Bread', price: 5.75 },
        { size: '7" Garlic Bread', price: 4.60 },
      ],
    },
    {
      id: "garlic-bread-cheese",
      name: "Garlic Bread & Cheese",
      description: "Fresh baked garlic bread with melted cheese",
      image: "",
      variants: [
        { size: '12" Garlic Bread & Cheese', price: 8.60 },
        { size: '10" Garlic Bread & Cheese', price: 6.90 },
        { size: '7" Garlic Bread & Cheese', price: 5.15 },
      ],
    },
    {
      id: "cheesy-garlic-bread",
      name: "Cheesy Garlic Bread",
      description: "Extra cheesy garlic bread with herbs",
      image: "",
      variants: [
        { size: "Regular Cheesy Garlic Bread", price: 4.90 },
        { size: "Large Cheesy Garlic Bread", price: 6.90 },
      ],
    },
    {
      id: "herb-bread",
      name: "Herb Bread",
      description: "Fresh baked bread with mixed herbs",
      image: "",
      variants: [
        { size: "Regular Herb Bread", price: 3.75 },
        { size: "Large Herb Bread", price: 5.25 },
      ],
    },
  ],
  "Burgers": [
    {
      id: "veggie-burger",
      name: "Veggie Burger",
      description: "Fresh veggie patty with lettuce, tomato and mayo",
      image: veggieBurger,
      variants: [
        { size: "Veggie Burger", price: 5.99 },
        { size: "Double Veggie Burger", price: 7.99 },
      ],
    },
    {
      id: "chicken-burger",
      name: "Chicken Burger",
      description: "Grilled chicken breast with lettuce and mayo",
      image: veggieBurger,
      variants: [
        { size: "Chicken Burger", price: 6.99 },
        { size: "Double Chicken Burger", price: 9.99 },
      ],
    },
    {
      id: "beef-burger",
      name: "Beef Burger",
      description: "Juicy beef patty with lettuce, tomato and sauce",
      image: veggieBurger,
      variants: [
        { size: "Beef Burger", price: 7.99 },
        { size: "Double Beef Burger", price: 10.99 },
      ],
    },
    {
      id: "cheese-burger",
      name: "Cheese Burger",
      description: "Beef patty with cheese, lettuce and tomato",
      image: veggieBurger,
      variants: [
        { size: "Cheese Burger", price: 7.49 },
        { size: "Double Cheese Burger", price: 10.49 },
      ],
    },
  ],
  "Wraps": [
    {
      id: "chicken-wrap",
      name: "Chicken Wrap",
      description: "Grilled chicken with fresh salad in a tortilla wrap",
      image: "",
      variants: [
        { size: "Chicken Wrap", price: 6.50 },
        { size: "Large Chicken Wrap", price: 8.50 },
      ],
    },
    {
      id: "veggie-wrap",
      name: "Veggie Wrap",
      description: "Fresh vegetables with hummus in a tortilla wrap",
      image: "",
      variants: [
        { size: "Veggie Wrap", price: 5.50 },
        { size: "Large Veggie Wrap", price: 7.50 },
      ],
    },
    {
      id: "tuna-wrap",
      name: "Tuna Wrap",
      description: "Tuna with mayo and fresh salad in a tortilla wrap",
      image: "",
      variants: [
        { size: "Tuna Wrap", price: 6.00 },
        { size: "Large Tuna Wrap", price: 8.00 },
      ],
    },
    {
      id: "lamb-wrap",
      name: "Lamb Wrap",
      description: "Seasoned lamb with fresh salad in a tortilla wrap",
      image: "",
      variants: [
        { size: "Lamb Wrap", price: 7.50 },
        { size: "Large Lamb Wrap", price: 9.50 },
      ],
    },
  ],
  "Chicken": [
    {
      id: "chicken-strips",
      name: "Chicken Strips",
      description: "Crispy chicken strips served with dip",
      image: chickenWings,
      variants: [
        { size: "3 Pieces", price: 4.99 },
        { size: "6 Pieces", price: 8.99 },
        { size: "9 Pieces", price: 12.99 },
      ],
    },
  ],
  "Paninis": [
    {
      id: "chicken-panini",
      name: "Chicken Panini",
      description: "Grilled chicken panini with cheese and vegetables",
      image: "",
      variants: [
        { size: "Regular Panini", price: 5.99 },
        { size: "Large Panini", price: 7.99 },
      ],
    },
  ],
  "Dirty Wild Wings": [
    {
      id: "buffalo-wings",
      name: "Buffalo Wings",
      description: "Spicy buffalo wings with hot sauce",
      image: chickenWings,
      variants: [
        { size: "6 Wings", price: 6.99 },
        { size: "12 Wings", price: 12.99 },
        { size: "18 Wings", price: 17.99 },
      ],
    },
  ],
  "Grilled Peri Peri": [
    {
      id: "peri-peri-chicken",
      name: "Peri Peri Chicken",
      description: "Grilled chicken with peri peri sauce",
      image: "",
      variants: [
        { size: "Quarter Chicken", price: 4.99 },
        { size: "Half Chicken", price: 8.99 },
        { size: "Whole Chicken", price: 15.99 },
      ],
    },
  ],
  "Snack Packs": [
    {
      id: "mixed-snacks",
      name: "Mixed Snack Pack",
      description: "Assorted snacks including onion rings and chicken bites",
      image: "",
      variants: [
        { size: "Small Pack", price: 3.99 },
        { size: "Large Pack", price: 6.99 },
      ],
    },
  ],
  "Sides": [
    {
      id: "chips",
      name: "Chips",
      description: "Golden crispy chips",
      image: "",
      variants: [
        { size: "Regular Chips", price: 2.99 },
        { size: "Large Chips", price: 4.99 },
      ],
    },
  ],
};

export const categories = Object.keys(menuData);