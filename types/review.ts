export interface ReviewUser {
  name: string;
}

export interface PopulatedReview {
  _id: string;
  product: string;          
  rating: number;
  title: string;
  comment: string;
  createdAt: string;        
  updatedAt: string;        
  isVerifiedPurchase: boolean;
  user: ReviewUser | null;
}