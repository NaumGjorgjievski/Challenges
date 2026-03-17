export interface Review {
  id: string;
  author: string;
  comment: string;
  stars: number;
}

export interface Restaurant {
  reviews: number;
  reviewsList?: Review[];
  parkinglot: boolean;
  phone: string;
  image: string;
  restauranttype: string;
  businessname: string;
  address: string;
  slug: string;
  email: string;
  id: string;
}
