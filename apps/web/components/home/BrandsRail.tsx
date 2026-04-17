export default function BrandsRail() {
    return (
        <section className="bg-gray-900 rounded-3xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
            <h2 className="text-3xl font-black tracking-tight mb-8 relative z-10">Discover Great Brands</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 relative z-10">
                {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex items-center justify-center hover:bg-white hover:text-gray-900 transition cursor-pointer font-black grayscale hover:grayscale-0 shadow-sm h-24">
                        BRAND {i}
                    </div>
                ))}
            </div>
        </section>
    );
}
