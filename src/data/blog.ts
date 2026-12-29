export const blogCategories = [
  { slug: 'brouwerij-de-klem', name: 'Brouwerij de Klem' },
  { slug: 'hellegat', name: 'Hellegat' },
  { slug: 'rupeliaan', name: 'Rupeliaan' },
];

export const formatDate = (d: Date) =>
  d.toLocaleDateString('nl-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Brussels' });
