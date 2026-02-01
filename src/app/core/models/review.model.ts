import { IUserProfile } from './auth.model';

export interface IReview {
  _id: string;
  message: string;
  user: IUserProfile;
  status: string;
  createdAt: string
}

export interface IReviewRes {
  message: string;
  data: IReview[];
}
