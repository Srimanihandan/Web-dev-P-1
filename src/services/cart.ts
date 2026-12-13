import type { Product } from './db';

export interface CartItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  unit: string;
  image: string;
}

export function addLine(cart: CartItem[], product: Product, quantity = 1): CartItem[] {
  if (!Number.isSafeInteger(quantity) || quantity < 1 || product.stock <= 0) return cart;
  if (cart.some(item => item.productId === product.id)) {
    return cart.map(item => item.productId === product.id
      ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) }
      : item);
  }
  return [...cart, {
    productId: product.id, productName: product.name, price: product.price,
    quantity: Math.min(product.stock, quantity), unit: product.unit, image: product.image
  }];
}

export function cartTotals(cart: CartItem[]) {
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  const paise = cart.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
  const taxPaise = Math.round(paise * 0.05);
  const deliveryCharge = paise > 0 && paise < 50_000 ? 30 : 0;
  const totalAmount = (paise + taxPaise + deliveryCharge * 100) / 100;
  return { cartCount, subtotal: paise / 100, tax: taxPaise / 100, deliveryCharge, totalAmount };
}
