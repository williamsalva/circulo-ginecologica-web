/** Esqueleto que se muestra al instante al navegar a una página con `[slug]`, mientras llega su contenido. */
export function ArticleSkeleton() {
  const bar = "animate-pulse rounded-full bg-plum-100";
  return (
    <div aria-busy="true" aria-label="Cargando">
      <section className="bg-blush pt-32 pb-16 sm:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5">
            <div className={`${bar} h-4 w-48`} />
            <div className={`${bar} h-12 w-full max-w-xl`} />
            <div className={`${bar} h-12 w-2/3`} />
            <div className={`${bar} h-4 w-full max-w-lg`} />
            <div className={`${bar} h-4 w-3/4 max-w-md`} />
            <div className="flex gap-3 pt-3">
              <div className={`${bar} h-12 w-48`} />
              <div className={`${bar} h-12 w-32`} />
            </div>
          </div>
          <div className="arch mx-auto aspect-[4/5] w-full max-w-sm animate-pulse bg-plum-100" />
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl space-y-4 px-5 sm:px-8">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className={`${bar} h-4 ${i % 3 === 2 ? "w-2/3" : "w-full"}`} />
          ))}
        </div>
      </section>
    </div>
  );
}
