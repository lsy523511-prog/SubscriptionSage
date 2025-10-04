import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return <HeroSection onScrollToForm={() => console.log('Scroll to form')} />;
}
