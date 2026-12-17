import { HeroSection } from '../components/home/HeroSection';
import { FeaturedCategories } from '../components/home/FeaturedCategories';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { BrandStorySection } from '../components/home/BrandStorySection';
import { WhyChooseAnvaya } from '../components/home/WhyChooseAnvaya';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCategories />
      <FeaturedProducts />
      <BrandStorySection />
      <WhyChooseAnvaya />
    </>
  );
}
