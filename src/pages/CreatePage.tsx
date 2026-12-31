import CommercialPreview116, {
  CommercialTrust116,
} from '@/components/hybrid/Commercial116';
import s from '@/components/hybrid/Commercial116.module.css';

export default function CreatePage() {
  return (
    <main data-tb-component-id="CreatePage" className={s.createPageShell}>
      <div className={s.createPageInner}>
        <CommercialPreview116 />
        <CommercialTrust116 />
      </div>
    </main>
  );
}
