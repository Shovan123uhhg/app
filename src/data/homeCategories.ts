export interface CategoryItem {
  name: string;
  image: string;
}

export interface HomeSection {
  title: string;
  items: CategoryItem[];
  search: string;
}

export const homeSections: HomeSection[] = [
  {
    title: "Revamp your home in style",
    items: [
      { name: "Cushion covers, bedsheets & more", image: "/images/categories/home-decor1.jpg" },
      { name: "Figurines, vases & more", image: "/images/categories/home-decor2.jpg" },
      { name: "Home storage", image: "/images/categories/home-storage.jpg" },
      { name: "Lighting solutions", image: "/images/categories/home-lighting.jpg" },
    ],
    search: "home decor"
  },
  {
    title: "Appliances for your home | Up to 55% off",
    items: [
      { name: "Air conditioners", image: "/images/categories/appliances-ac.jpg" },
      { name: "Refrigerators", image: "/images/categories/appliances-fridge.jpg" },
      { name: "Microwaves", image: "/images/categories/appliances-microwave.jpg" },
      { name: "Washing machines", image: "/images/categories/appliances-washing.jpg" },
    ],
    search: "home appliances"
  },
  {
    title: "Bulk order discounts + Up to 18% GST savings",
    items: [
      { name: "Up to 45% off | Laptops", image: "/images/categories/electronics-laptops.jpg" },
      { name: "Up to 60% off | Kitchen appliances", image: "/images/categories/kitchen-appliances.jpg" },
      { name: "Min. 50% off | Office furniture", image: "/images/categories/office-furniture.jpg" },
      { name: "Register using GST, Udyam, FSSAI or BPAN", image: "/images/categories/business-registration.jpg" },
    ],
    search: "business supplies"
  },
  {
    title: "Starting ₹49 | Deals on home essentials",
    items: [
      { name: "Cleaning supplies", image: "/images/categories/cleaning-supplies.jpg" },
      { name: "Bathroom accessories", image: "/images/categories/bathroom-accessories.jpg" },
      { name: "Home tools", image: "/images/categories/home-tools.jpg" },
      { name: "Wallpapers", image: "/images/categories/wallpapers.jpg" },
    ],
    search: "home essentials"
  }
];
