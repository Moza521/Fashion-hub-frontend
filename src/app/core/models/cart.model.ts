import { IUserProfile } from './auth.model';

export interface ICart {
  _id: string;
  userId: string;
  guestId: string;
  items: ICartItem[];
}

export interface ICartWithUser {
  _id: string;
  userId: IUserProfile;
  guestId: string;
  items: ICartItem[];
  createdAt: string;
}

export interface ICartRes {
  message: string;
  data: ICartWithUser[];
}

export interface ICartItem {
  productId: IProduct;
  quantity: number;
  color: string;
  size: string;
  priceAtAdded: number;
  priceChanged: boolean;
}

export interface IProduct {
  _id: string;
  name: string;
  description: string;
  slug: string;
  price: number;
  stock: number;
  imgURI: string;
  category: string;
  subCategory: string;
  isDeleted: boolean;
  isActive: boolean;
  sold: number;
  colors: string[];
}

export interface ICartReq {
  productId: string;
  quantity: number;
}
