export interface ISubCategory {
  _id: string;
  name: string;
  slug: string;
  isDeleted: boolean;
  category: string;
}

export interface ISubCategoryRes {
  message: string;
  data: ISubCategory;
}

export interface ISubCategoriesRes {
  message: string;
  data: ISubCategory[];
}
