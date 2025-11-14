export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
  category: string;
  subCategory: string;
};

export type CartItem = Product & {
  quantity: number;
};

export type Store = {
  id: string;
  name: string;
  address: string;
  city: string;
  zip: string;
  phone: string;
  hours: string;
};
