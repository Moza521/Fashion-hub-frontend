export interface IProduct {
  _id: string;
  name: string;
  description: string;
  slug: string;
  price: number;
  stock: number;
  imgURI: string;
  category: IProductCategory;
  subCategory: IProductSubCategory;
  isDeleted: boolean;
  isActive: boolean;
  sold: number;
  colors: string[];
  variants: IProductVariant[];
}
export interface IProductVariant {
  _id: string;
  color: string;
  size: string;
  numOfStock: number;
}

export interface IProductCategory {
  _id: string;
  name: string;
}

export interface IProductSubCategory {
  _id: string;
  name: string;
}

export interface IProductsRes {
  message: string;
  data: IProduct[];
}

export interface IProductsWithPaginationRes {
  message: string;
  data: IProduct[];
  meta: {
    totalDocuments: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}

export interface IProductRes {
  message: string;
  data: IProduct;
}

export interface IHomeDataRes {
  message: string;
  data: {
    bestSellersForMen: IProduct[];
    bestSellersForWomen: IProduct[];
    menNew: IProduct[];
    womenNew: IProduct[];
  };
}
