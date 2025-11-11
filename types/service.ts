export type Service = {
  id: string;
  name: string;
  description?: string;
  images: string[];
  price: number;
  priceId: string;
  quantity: number;
  isInCart?: boolean;
};