export interface Product {
    id: number;
    name: string;
    type: 'сыпучий' | 'желеобразный';
    image?: string;
    price: number;
    category: { id: number; name: string };
    stock: number;
  }
  
  export const categories = [
    { id: 1, name: "Сыпучие конфеты" },
    { id: 2, name: "Желеобразные" },
    { id: 3, name: "Мармелад" },
    { id: 4, name: "Кислые" },
    { id: 5, name: "Мини-форматы" },
  ];
  
  export const products: Product[] = [
    { id: 1, name: "Haribo Goldbären 200g", type: "желеобразный", price: 159.99, category: categories[1], stock: 300 },
    { id: 2, name: "Haribo Starmix 250g", type: "сыпучий", price: 189.99, category: categories[0], stock: 200 },
    { id: 3, name: "Haribo Happy Cherries", type: "желеобразный", price: 169.99, category: categories[1], stock: 200 },
    { id: 4, name: "Haribo Sauer-Schlangen", type: "желеобразный", price: 149.99, category: categories[3], stock: 180 },
    { id: 5, name: "Haribo Mini-Mix", type: "сыпучий", price: 129.99, category: categories[4], stock: 300 },
    { id: 6, name: "Haribo Fruity-Bussi", type: "желеобразный", price: 149.99, category: categories[2], stock: 220 },
    { id: 7, name: "Haribo Pasta Frutta", type: "желеобразный", price: 189.99, category: categories[2], stock: 150 },
    { id: 8, name: "Haribo Cola Bottles", type: "сыпучий", price: 169.99, category: categories[0], stock: 220 },
    { id: 9, name: "Haribo Peach Rings", type: "желеобразный", price: 159.99, category: categories[1], stock: 190 },
    { id: 10, name: "Haribo Supermix", type: "сыпучий", price: 199.99, category: categories[0], stock: 120 },
  ];