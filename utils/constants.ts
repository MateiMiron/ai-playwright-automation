export const BASE_URL = 'http://localhost:5173';

/**
 * Task-related constants.
 */
export const TASKS = {
  PRIORITIES: {
    LOW: 'Low',
    MEDIUM: 'Medium',
    HIGH: 'High',
  },
  EMPTY_STATES: {
    NO_TASKS: 'No tasks yet. Add one above!',
    NO_ACTIVE: 'No active tasks.',
    NO_COMPLETED: 'No completed tasks.',
  },
};

/**
 * Contact-related constants.
 */
export const CONTACTS = {
  EMPTY_STATE: 'No contacts yet. Add one above!',
};

/**
 * Product-related constants.
 */
export const PRODUCTS = {
  CATEGORIES: {
    ALL: 'All Categories',
    ELECTRONICS: 'Electronics',
    FURNITURE: 'Furniture',
    OFFICE_SUPPLIES: 'Office Supplies',
  },
  STOCK_STATUS: {
    ALL: 'All Stock',
    IN_STOCK: 'In Stock',
    OUT_OF_STOCK: 'Out of Stock',
  },
  SORT_OPTIONS: {
    BY_NAME: 'Sort by Name',
    PRICE_LOW_HIGH: 'Price: Low to High',
    PRICE_HIGH_LOW: 'Price: High to Low',
  },
};

/**
 * Static product data (read-only, pre-populated in the app).
 */
export const TEST_DATA = {
  PRODUCTS: {
    KNOWN_PRODUCTS: [
      { name: 'Desk Lamp', price: '$34.99', category: 'Office Supplies', stock: 'In Stock' },
      { name: 'Mechanical Keyboard', price: '$89.99', category: 'Electronics', stock: 'In Stock' },
      { name: 'Monitor Stand', price: '$49.99', category: 'Furniture', stock: 'Out of Stock' },
      { name: 'Notebook', price: '$12.99', category: 'Office Supplies', stock: 'In Stock' },
      { name: 'Pen Set', price: '$8.99', category: 'Office Supplies', stock: 'In Stock' },
      { name: 'Standing Desk Mat', price: '$39.99', category: 'Furniture', stock: 'In Stock' },
      { name: 'USB-C Hub', price: '$45.99', category: 'Electronics', stock: 'Out of Stock' },
      { name: 'Webcam HD', price: '$59.99', category: 'Electronics', stock: 'In Stock' },
      { name: 'Wireless Charger', price: '$19.99', category: 'Electronics', stock: 'In Stock' },
      { name: 'Wireless Mouse', price: '$29.99', category: 'Electronics', stock: 'In Stock' },
    ],
  },
};
