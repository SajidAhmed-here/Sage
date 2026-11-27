const photos = [
  {
    src: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?auto=format&fit=crop&w=800&q=80",
    alt: "Students working together around a laptop",
    span: "sm:col-span-2 sm:row-span-2",
    tilt: "tilt-left",
  },
  {
    src: "https://images.unsplash.com/photo-1619512673224-91cfb2688284?auto=format&fit=crop&w=700&q=80",
    alt: "Students sitting on a bench under trees on campus",
    span: "",
    tilt: "tilt-right",
  },
  {
    src: "https://images.unsplash.com/photo-1583373834259-46cc92173cb7?auto=format&fit=crop&w=700&q=80",
    alt: "University building with a green lawn out front",
    span: "",
    tilt: "tilt-left",
  },
  {
    src: "https://images.unsplash.com/photo-1621274790572-7c32596bc67f?auto=format&fit=crop&w=700&q=80",
    alt: "A student sitting on a bench during the day",
    span: "",
    tilt: "tilt-right",
  },
  {
    src: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?fm=jpg&auto=format&fit=crop&w=800&q=80",
    alt: "Students walking near a university building",
    span: "sm:col-span-2",
    tilt: "tilt-left",
  },
];

export function CampusLife() {
  return (
    <section
      id="campus-life"
      className="py-20 sm:py-24 bg-soft-green"
      aria-labelledby="campus-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-mid text-xs font-medium tracking-[0.24em] uppercase mb-3">
              Campus life
            </p>
            <h2
              id="campus-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-deep"
            >
              Where the next chapter actually happens
            </h2>
          </div>
          <p className="text-muted text-[15px] max-w-sm">
            Lecture halls, campus greens, group projects at 11pm — a small
            look at the world our advice is meant to fit into.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 auto-rows-[140px] sm:auto-rows-[160px]">
          {photos.map((photo) => (
            <div key={photo.src} className={`gallery-item relative ${photo.span}`}>
              <div className={`photo-frame ${photo.tilt} h-full w-full`}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
