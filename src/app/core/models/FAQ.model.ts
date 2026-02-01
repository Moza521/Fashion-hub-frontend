export interface IFAQ {
  _id: string;
  question: string;
  answer: string;
  isDeleted: boolean;
  isOpen?: boolean;
}

export interface IFAQsRes {
  message: string;
  data: IFAQ[];
}

export interface IFAQRes {
  message: string;
  data: IFAQ;
}
