import CraftureProductPreview from '../../../components/CraftureProductPreview';
export const metadata = {
  title: 'Networker | LinkedIn Outreach Tools | Crafture',
  description: 'Organize LinkedIn outreach and personalize messages with Networker by Crafture.',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};
export default function NetworkerPage() {
  return <CraftureProductPreview name="Networker" type="CRAFTURE / OUTREACH"
    title="Make your LinkedIn outreach more personal."
    description="Use a more organized approach to reaching out to hiring managers and starting professional conversations."
    steps={[
      ['Choose the people you want to reach', 'Start with a clear audience for your outreach.'],
      ['Write a message that fits the person', 'Use relevant details and your real experience instead of a generic introduction.'],
      ['Keep campaigns organized', 'Review how you’re approaching outreach in one place.'],
    ]}
    closing="The product demo and installation link will be added here once the access path has been verified."
  />;
}
