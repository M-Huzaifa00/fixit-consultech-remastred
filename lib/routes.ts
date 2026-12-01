/** Every internal URL in one place, so links never drift from the route tree. */
export const routes = {
  home: "/",
  about: "/about",
  pricing: "/pricing",
  bookkeeping: "/services/bookkeeping",
  saas: "/industries/saas-tech",
  houston: "/locations/houston",
  resources: "/resources",
  seriesA: "/resources/preparing-your-books-for-series-a",
  consultation: "/consultation",
  services: "/#services",
  how: "/#how",
  reviews: "/#reviews",
  security: "/#security",
  faq: "/#faq",
  offices: "/about#offices",
  careers: "/about#careers",
} as const;
