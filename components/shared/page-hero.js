// Reusable page hero. Two variants:
//   simple, cream background, used for most utility/stub pages.
//   image, full-bleed image with overlay, used for communities, architects.
//
// Optional `children` render below the subtitle inside the hero column and
// are typically used for CTA buttons.

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  credit,
  variant = 'simple',
  align = 'left',
  children,
}) {
  if (variant === 'image' && image) {
    return (
      <section className="relative flex min-h-[max(68svh,560px)] w-full overflow-hidden">
        <img src={image} alt={imageAlt || title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
        {credit && (
          <span className="absolute bottom-3 right-4 z-10 text-[10px] uppercase tracking-[0.2em] text-white/70">{credit}</span>
        )}
        <div className="relative w-full container flex flex-col justify-end pt-28 pb-14 lg:pb-20">
          <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
            {eyebrow && (
              <div className="flex items-center mb-5">
                <span className="editorial-rule" />
                <span className="text-xs uppercase tracking-[0.32em] text-white [text-shadow:_0_1px_8px_rgba(0,0,0,0.8)]">{eyebrow}</span>
              </div>
            )}
            <h1 className="font-serif text-white text-balance text-3xl md:text-4xl lg:text-5xl leading-[1.05] font-medium [text-shadow:_0_2px_14px_rgba(0,0,0,0.45)]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-white [text-shadow:_0_1px_8px_rgba(0,0,0,0.7)] text-base md:text-lg mt-5 max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-sand-50 border-b border-border">
      <div className="container pt-32 lg:pt-36 pb-14 lg:pb-20">
        <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
          {eyebrow && (
            <div className="editorial-eyebrow mb-5">
              <span className="editorial-rule" />
              {eyebrow}
            </div>
          )}
          <h1 className="font-serif text-palm text-balance text-3xl md:text-4xl lg:text-5xl leading-[1.05]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-foreground/70 text-base md:text-lg mt-5 leading-relaxed">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
