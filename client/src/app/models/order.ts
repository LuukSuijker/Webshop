export interface Address {
  fullName: string;
  street: string;
  houseNumber: string;
  postalCode: string;
  city: string;
}

export interface OrderLine {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: number;
  createdAt: string;
  status: string;
  total: number;
  shippingAddress: Address;
  lines: OrderLine[];
}

export interface PlaceOrderRequest {
  items: { productId: number; quantity: number }[];
  shippingAddress: Address;
}