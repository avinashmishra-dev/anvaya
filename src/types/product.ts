export type CategoryId = 'energy-stone' | 'karungali' | 'rudraksh';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortLabel: string;
  description: string;
  image: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  categoryName: string;
  price: number;
  originalPrice?: number;
  shortDescription: string;
  detailedDescription: string;
  images: string[];
  specifications: ProductSpecification[];
  featured?: boolean;
  traditionNote?: string;
}

export interface CountryCodeOption {
  code: string;
  label: string;
  country: string;
  minDigits: number;
  maxDigits: number;
}
