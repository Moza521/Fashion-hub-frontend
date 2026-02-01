export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  image: string;
  isDeleted: boolean;
  subcategories: ISubcategories[];
}

export interface ICategoriesRes {
  message: string;
  data: ICategory[];
}

export interface ICategoryRes {
  message: string;
  data: ICategory;
}

export interface ISubcategories {
  _id: string;
  name: string;
  slug: string;
  category: string;
  isDeleted: boolean;
}
