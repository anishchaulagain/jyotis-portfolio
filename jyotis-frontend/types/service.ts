export interface SubService {
  _id?: string;
  name: string;
  description?: string;
  price?: number;
  image?: string;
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
