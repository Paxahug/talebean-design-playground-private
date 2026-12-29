import CommercialPreview116, {
  CandidatePackages116,
  CommercialTrust116,
} from '@/components/hybrid/Commercial116';

export default function CreatePage() {
  return (
    <main data-tb-component-id="CreatePage" style={{ maxWidth: 1120, margin: '0 auto', padding: '24px 16px 48px' }}>
      <CommercialPreview116 />
      <CommercialTrust116 />
      <CandidatePackages116 />
    </main>
  );
}
