# React Product Search Exercise

## Introduction

If you install and run the starter code, it should already display this:

![Screenshot](./screenshot.png)

The product list is currently rendered statically. You can use this as sample data:

```tsx
const PRODUCTS = [
  { id: 1, name: "MacBook Air", category: "Laptop", inStock: true },
  { id: 2, name: "MacBook Pro", category: "Laptop", inStock: false },
  { id: 3, name: "iPhone 17", category: "Phone", inStock: true },
  { id: 4, name: "Pixel 9", category: "Phone", inStock: true },
  { id: 5, name: "Galaxy S24", category: "Phone", inStock: false },
];
```

## Exercise: Search as you type

Your task is to create "search-as-you-type" functionality on the list of products that is currently statically rendered.

The product list displayed below the search box should update while the user enters the search term.

## Bonus: Group results

Group the products in the result list by category
