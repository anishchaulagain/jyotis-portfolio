export interface SubService {
  _id?: string;
  title: string;
  nepaliTitle?: string;
  category?: string;
  description?: string;
  price?: number;
  image?: string;
  duration?: string;
  location?: string;
  participants?: string;
  featured?: boolean;
}

export interface Service {
  _id: string;
  title: string;
  description: string;
  icon?: string;
  children: SubService[];
  createdAt?: string;
  updatedAt?: string;
}
