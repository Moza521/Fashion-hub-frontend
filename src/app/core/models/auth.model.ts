export interface ILogin {
  email: string;
  password: string;
}

export interface ILoginRes {
  message: string;
  token: string;
  guestId: string;
}

export interface IUserAddresses {
  _id: string;
  addressType: string;
  governorate: string;
  city: string;
  street: string;
  building: string;
  floor: string;
  isDefault: boolean;
}

export interface IUserData {
  _id: string;
  name: string;
  role: string;
  iat: number;
  exp: number;
}

export interface IUserProfile {
  _id: string;
  name: string;
  role: string;
  mobile: string[];
  email: string;
  addresses: IUserAddresses[];
  createdAt: string;
  isDeleted: boolean;
}

export interface IUserProfileRes {
  message: string;
  data: IUserProfile;
}

export interface IUsersProfileRes {
  message: string;
  data: IUserProfile[];
}

export interface IUserRegister {
  name: string;
  email: string;
  password: string;
  mobile: string;
}
