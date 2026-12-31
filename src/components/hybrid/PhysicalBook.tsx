import { fantasyWorld, type fantasyWorlds } from '@/lib/hybrid-catalog';
import { useLanguage } from '@/i18n/LanguageContext';
import { getWorldText } from '@/i18n/catalogTranslations';
import s from './hybrid.module.css';

export function PhysicalBook({
  worldId,
  name,
  title,
  customIdea,
  sample = false,
}: {
  worldId: (typeof fantasyWorlds)[number]['id'];
  name?: string;
  title?: string;
  customIdea?: string;
  sample?: boolean;
}) {
  const { lang, t } = useLanguage();
  const world = fantasyWorld(worldId)!;
  const worldText = getWorldText(world, lang);
  const file = `${sample ? 'tina-' : ''}${world.asset}`;
  const isCustom = !sample && Boolean(customIdea && customIdea.trim());
  const displayName = name?.trim() || t('Bé yêu', 'Your Child');
  const subtitleText = isCustom
    ? customIdea!.trim()
    : title || worldText.coverSubtitle;

  return (
    <figure
      className={s.physicalBook}
      data-book-kind={
        sample ? 'TINA_SAMPLE' : isCustom ? 'CUSTOM_WORLD_PREVIEW' : 'TEXT_FREE_PREVIEW'
      }
    >
      <div className={s.spine}>
        {sample ? 'Tina · TaleBean' : `${displayName} · TaleBean`}
      </div>
      <div className={s.pageBlock} />
      <div className={s.front}>
        {isCustom ? (
          <img
            src="/hero-dobi-universe.webp"
            alt={t(
              `Bìa sách tưởng tượng riêng của ${displayName}`,
              `Custom imagination book cover for ${displayName}`
            )}
            style={{ objectPosition: '76% 42%' }}
          />
        ) : (
          <img
            src={`/assets/hybrid-covers/${file}-800.webp`}
            srcSet={`/assets/hybrid-covers/${file}-480.webp 480w, /assets/hybrid-covers/${file}-800.webp 800w`}
            sizes="(max-width:650px) 260px, 340px"
            alt={
              sample
                ? t(`Sách mẫu ${worldText.title}`, `Sample book ${worldText.title}`)
                : t(
                    `Tranh bìa định hướng ${worldText.label}`,
                    `Directional cover illustration for ${worldText.label}`
                  )
            }
          />
        )}
        {!sample && (
          <div className={s.coverTitle}>
            <small>
              {isCustom
                ? t('✨ THẾ GIỚI RIÊNG CỦA BÉ', "✨ YOUR CHILD'S OWN WORLD")
                : t('TALEBEAN · CÂU CHUYỆN CỦA', 'TALEBEAN · STORY OF')}
            </small>
            <strong
              style={
                displayName.length > 18
                  ? { fontSize: 'clamp(15px, 1.35vw, 19px)', lineHeight: 1.24 }
                  : displayName.length > 12
                    ? { fontSize: 'clamp(17px, 1.6vw, 22px)', lineHeight: 1.22 }
                    : undefined
              }
            >
              {displayName}
            </strong>
            <span
              style={
                subtitleText.length > 42
                  ? {
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }
                  : undefined
              }
            >
              {subtitleText}
            </span>
          </div>
        )}
      </div>
    </figure>
  );
}
