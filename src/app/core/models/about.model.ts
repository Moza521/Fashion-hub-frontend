export interface IAbout {
  _id: string;
  title: string;
  description: string;
  image: string;
}

export interface IAboutRes {
  message: string;
  data: IAbout[];
}
