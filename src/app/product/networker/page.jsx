import CraftureProductPreview from '../../../components/CraftureProductPreview';

export const metadata = {
  title: 'Networker | LinkedIn Outreach Campaigns | Crafture',
  description: 'Create LinkedIn outreach campaigns for hiring managers and HR teams with Networker by Crafture.',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function NetworkerPage() {
  return <CraftureProductPreview name="Networker" type="CRAFTURE / OUTREACH"
    title="Reach hiring managers and HR teams on LinkedIn."
    description="Create a campaign around the roles you’re targeting, add relevant contacts, and send your outreach through the campaign."
    steps={[
      ['Create a campaign', 'Name the campaign and decide which roles or companies you want to reach.'],
      ['Add contacts and a message', 'Choose the hiring managers and HR contacts you want to reach and add your outreach message.'],
      ['Launch your outreach', 'When you launch the campaign, Networker sends the outreach to the LinkedIn contacts you selected.'],
    ]}
    closing="See how a sample campaign goes from setup to sending. The example does not send any real messages."
    action={{ label: 'See the Networker demo', href: '/#networker' }}
  />;
}
