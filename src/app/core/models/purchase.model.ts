import { IUserAddresses, IUserProfile } from './auth.model';

export interface IPurchase {
  _id: string;
  user: string;
  clientSnapshot: IClientSnapshot;
  products: IPurchaseProduct[];
  totalPrice: number;
  purchasedAt: string;
  status: string;
  units: number;
  deliveryDate: Date;
  returnRequest: IReturnRequest;
}

export interface IReturnRequest {
  isRequested: boolean;
  requestDate: Date;
  reason: string;
  adminNotes: string;
  status: string;
}

export interface IClientSnapshot {
  name: string;
  email: string;
  mobile: string;
  address: IUserAddresses;
}

export interface IPurchaseProduct {
  _id: string;
  product: IPurProduct;
  color: string;
  size: string;
  quantity: number;
}

export interface IPurProduct {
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

export interface IPurchaseRes {
  message: string;
  data: IPurchase[];
}

export interface IPurchaseDetails {
  _id: string;
  user: IUserProfile;
  clientSnapshot: IClientSnapshot;
  products: IPurchaseProduct[];
  totalPrice: number;
  purchasedAt: string;
  status: string;
  units: number;
  deliveryDate: Date;
  returnRequest: IReturnRequest;
}

export interface IOnePurchaseRes {
  message: string;
  data: IPurchaseDetails;
}
