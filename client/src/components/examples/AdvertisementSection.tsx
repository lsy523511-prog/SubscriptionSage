import AdvertisementSection from '../AdvertisementSection';

export default function AdvertisementSectionExample() {
  return <AdvertisementSection onSubmit={(data) => console.log('Ad submitted:', data)} />;
}
