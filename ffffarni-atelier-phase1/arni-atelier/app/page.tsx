import Vessel from "@/components/Vessel";

const collections = [
  ["Art and paintings", "#5A1A24"],
  ["Handmade crafts", "#A8947E"],
  ["Home decor", "#2B201D"],
  ["Accessories", "#8A4B45"],
];

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl bg-sand md:grid-cols-2">
        <div className="bg-wine px-7 py-14 text-ivory md:rounded-r-[14rem] md:py-28 md:pl-12">
          <h1 className="text-4xl md:text-6xl">Made by hand, chosen for your home</h1>
          <p className="mt-5 max-w-sm font-light">Artwork, crafts and decorative pieces for spaces with a little character.</p>
          <a href="#collections" className="btn mt-8">Explore collection</a>
        </div>
        <div className="flex items-end justify-center gap-2 px-6 pt-12">
          <Vessel className="w-2/5" />
          <Vessel tone="#5A1A24" className="w-1/4" />
          <Vessel tone="#A8947E" className="w-1/5" />
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl">Collections</h2>
        <ul className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
          {collections.map(([name, tone]) => (
            <li key={name}>
              <div className="arch flex aspect-[3/4] items-end justify-center bg-sand p-6"><Vessel tone={tone} className="w-3/4" /></div>
              <h3 className="mt-3 text-lg">{name}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section id="shop" className="bg-wine px-5 py-14 text-center text-ivory">
        <h2 className="text-3xl">The shop is being prepared</h2>
        <p className="mt-3 font-light">New arrivals and best sellers will appear here soon.</p>
      </section>

      <section id="about" className="mx-auto max-w-2xl px-5 py-16 text-center">
        <h2 className="text-3xl">About the atelier</h2>
        <p className="mt-4 text-taupe">Arni Atelier brings together art, handmade craft and everyday objects made with care.</p>
      </section>
    </>
  );
}
