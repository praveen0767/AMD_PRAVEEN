import Link from 'next/link';

export default function HeroBanner() {
    return (
        <section className="bg-blue-600 rounded-3xl flex flex-col md:flex-row items-center justify-between text-white shadow-lg relative overflow-hidden h-auto md:h-[480px] w-full">
            {/* Background Graphic Overlay */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>

            {/* Promotional Messaging */}
            <div className="relative z-10 p-8 md:p-16 max-w-3xl space-y-6 flex-1">
                <div className="inline-flex items-center gap-2 bg-yellow-400 text-yellow-900 px-4 py-1.5 font-black text-[11px] uppercase tracking-widest rounded-full shadow border border-yellow-300">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                    </span>
                    Mega Savings Event
                </div>
                <h1 className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight text-white drop-shadow-sm">
                    Upgrade Everything.<br /> <span className="text-yellow-400">Up to 60% Off.</span>
                </h1>
                <p className="text-blue-100 text-lg sm:text-xl font-medium max-w-lg leading-snug">
                    Score massive deals on premium appliances, smart home tech, and everyday essentials. Members get an extra ₹2000 off.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row gap-4">
                    <Link href="/c/deals" className="inline-block bg-white text-blue-700 px-8 py-4 rounded-full font-black text-lg hover:bg-yellow-400 hover:text-yellow-900 hover:scale-105 transition transform shadow-lg text-center">
                        Shop the Deals
                    </Link>
                    <Link href="/c/new" className="inline-block bg-blue-700 border border-blue-400 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-800 transition text-center">
                        View New Arrivals
                    </Link>
                </div>
            </div>

            {/* Hero Visual Collage */}
            <div className="relative z-10 p-8 hidden lg:flex items-center justify-center relative w-full max-w-[400px] h-full">
                {/* Main Floating Card */}
                <div className="absolute z-30 bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition duration-500 flex flex-col items-center gap-4">
                    <div className="text-9xl drop-shadow-2xl">📺</div>
                    <div className="bg-white text-blue-900 px-4 py-2 font-black rounded-lg shadow-inner mt-4 w-full text-center tracking-tight">
                        4K QLED ₹29,990
                    </div>
                </div>

                {/* Secondary Floating Card Blur */}
                <div className="absolute z-20 right-0 bottom-10 bg-white/5 backdrop-blur border border-white/10 p-6 rounded-2xl shadow-xl transform -rotate-6 translate-x-8">
                    <div className="text-7xl drop-shadow-xl blur-[1px]">🎧</div>
                </div>
            </div>
        </section>
    );
}
