import Link from 'next/link';

export default function PromoGrid() {
    const promos = [
        { title: "Top Rated Tech", emoji: "💻", theme: "bg-indigo-100 text-indigo-900", link: "/c/electronics" },
        { title: "Home Makeovers", emoji: "🛋", theme: "bg-amber-100 text-amber-900", link: "/c/home" },
        { title: "Everyday Essentials", emoji: "🧼", theme: "bg-blue-100 text-blue-900", link: "/c/groceries" },
        { title: "Festive Fashion", emoji: "👗", theme: "bg-pink-100 text-pink-900", link: "/c/fashion" },
    ];

    return (
        <section>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {promos.map((promo, idx) => (
                    <Link href={promo.link} key={idx} className={`rounded-3xl p-6 md:p-8 flex flex-col justify-between overflow-hidden relative group cursor-pointer border border-transparent hover:shadow-xl transition-all ${promo.theme}`}>
                        <h3 className="text-lg md:text-xl font-black leading-snug w-2/3 z-10">{promo.title}</h3>
                        <span className="font-bold text-sm mt-4 underline decoration-2 underline-offset-4 group-hover:scale-105 origin-left transition-transform z-10">
                            Shop Now
                        </span>
                        <div className="absolute -bottom-4 -right-4 text-7xl md:text-8xl opacity-80 group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-300">
                            {promo.emoji}
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
