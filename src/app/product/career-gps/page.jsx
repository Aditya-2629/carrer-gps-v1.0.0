import CraftureProductPreview from '../../../components/CraftureProductPreview';
import ResumeComparison from './ResumeComparison';
export const metadata = {
  title: 'Career GPS | U.S. Job Search Assessment | Crafture',
  description: 'See where your job search is stalling and what to improve first with Career GPS.',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};
export default function CareerGpsPage() {
  return <CraftureProductPreview name="Career GPS" type="CRAFTURE / CAREER ASSESSMENT"
    title="See where your job search is getting stuck."
    description="Review your resume, LinkedIn profile, and job search, then get a plan for what to improve first."
    steps={[
      ['Overview', 'See where your search is stalling, what to try this week, and a longer-term roadmap.'],
      ['Resume Lab', 'Find gaps between what your target roles ask for and the real experience your resume shows.'],
      ['LinkedIn', 'Get suggestions for your headline and About section based on the types of roles you want.'],
    ]}
    action={{ label: 'Start the free Career GPS check', href: 'https://carrer-gps-asess.onrender.com/' }}
    closing="Start with a preview. After you speak with the Crafture team, we’ll email your full free report and a tailored, ATS-friendly resume."
  >
    <ResumeComparison />
  </CraftureProductPreview>;
}
