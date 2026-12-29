import data from './products.json';

export const products = data;
export type Product = (typeof data)[number];

export const categories = [
  { slug: 'brouwerij-de-klem', name: 'Brouwerij De Klem' },
  { slug: 'hellegat', name: 'Hellegat' },
  { slug: 'rupeliaan', name: 'Rupeliaan' },
];

export const euro = (n: number) => '€ ' + n.toFixed(2).replace('.', ',');

export function priceLabel(p: Product) {
  const prices = p.variants.map((v) => v.price);
  const min = Math.min(...prices);
  return (min === Math.max(...prices) ? '' : 'Vanaf ') + euro(min);
}
