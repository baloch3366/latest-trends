import { GetProductBySlugAction } from '@/app/actions/product-action';
import { notFound } from 'next/navigation';
import ProductDetailClient from './product-details-client';
import { getProductReviews, getUserReview } from '@/app/actions/review-action';
import { auth } from '@/auth';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await GetProductBySlugAction(slug);
  if (!product) notFound();
  
  const session = await auth()
  // Fetch reviews (first page)
  const reviewsData = await getProductReviews({
    productId: product._id.toString(),
    page: 1,
    limit: 10,
  });

  // Fetch user's existing review (if logged in)
  let userReview = null;
  if (session?.user?.id) {
    userReview = await getUserReview(product._id.toString());
  }


  return <ProductDetailClient 
  product={product}
  initialReviews={reviewsData.data}
  initialTotal={reviewsData.totalReviews}
  initialPage={reviewsData.currentPage}
  totalPages={reviewsData.totalPages}
  userReview={userReview}

  />;
}