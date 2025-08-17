export interface CategoryCards {
    id: string;
    title: string;
    discription: string;
    image: string

}
export interface HomePageProps {
  products: CategoryCards[];
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  discountPercentage: number;
  rating: number;
  description: string;
  prod? : Product;
  name?: string;
  stock: number;
  brand: string;
  images: string[];
  availabilityStatus: string;
  reviews: Review[];
  tags: string[];
  pros:proood;

}
interface proood{
  title: string;
  description: string;
}

export interface PrizeSectionProps {
  discountPercentage: number;
  price: number;
  mainText?: string;
  secText?: string;
}

export interface Props {
  params: {
    productId: number;
    prod : any
    productDetails:Product;
    reviews: Review[];
  };
}

export interface CartItem extends Product {
  quantity: number;

}

export interface CommentCardProps {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductDetailPageProps {
  product: Product | null; 
}
