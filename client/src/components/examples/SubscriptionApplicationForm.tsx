import SubscriptionApplicationForm from '../SubscriptionApplicationForm';

export default function SubscriptionApplicationFormExample() {
  return (
    <div className="p-8 bg-background">
      <SubscriptionApplicationForm onSubmit={(data) => console.log('Submitted:', data)} />
    </div>
  );
}
