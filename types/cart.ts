export interface CartItem {
  productId: string;     
  variantId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  slug: string;
  countInStock?: number;
  color?: string;
  size?: string;
}