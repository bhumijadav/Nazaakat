import { useEffect } from 'react';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { HeroSection } from '../components/home/HeroSection';
import { MakerSection } from '../components/home/MakerSection';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { StorySection } from '../components/home/StorySection';
import { ValuesSection } from '../components/home/ValuesSection';
import { ShopLayout } from '../components/layout/ShopLayout';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './HomePage.css';

export function HomePage() {
  useScrollReveal('.home-page .reveal');

  useEffect(() => {
    document.title = 'Nazaakat by Saniya — Modest Luxury, Woven with Grace';
  }, []);

  return (
    <ShopLayout className="home-page">
      <HeroSection />
      <CategoriesSection />
      <MakerSection />
      <StorySection />
      <ValuesSection />
      <NewsletterSection />
    </ShopLayout>
  );
}
