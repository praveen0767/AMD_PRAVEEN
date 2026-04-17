import Link from 'next/link';
import SectionHeading from './SectionHeading';

export default function CategoryChips() {
    const categories = [
        { title: 'Fresh Grocery', icon: '🥦', slug: 'grocery', bg: 'bg-green-100 text-green-700' },
        { title: 'Mobiles', icon: '📱', slug: 'mobiles', bg: 'bg-indigo-100 text-indigo-700' },
        { title: 'Fashion', icon: '👕', slug: 'fashion', bg: 'bg-pink-100 text-pink-700' },
        { title: 'Home & Kitchen', icon: '🛋️', slug: 'home', bg: 'bg-amber-100 text-amber-700' },
        { title: 'Pharmacy', icon: '💊', slug: 'pharmacy', bg: 'bg-teal-100 text-teal-700' },
        { title: 'Toys & Kids', icon: '🧸', slug: 'toys', bg: 'bg-purple-100 text-purple-700' },
    ];

    return (
        <section>
            <SectionHeading title="Top Categories" viewAllLink="/categories" />
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                {categories.map((cat) => (
                    <Link href={`/c/${cat.slug}`} key={cat.slug}>
                        <div className="group cursor-pointer rounded-3xl border border-gray-100 p-6 flex flex-col items-center justify-center gap-3 hover:shadow-xl hover:border-blue-200 transition bg-white h-full relative overflow-hidden">
                            <div className={`h-16 w-16 rounded-full ${cat.bg} text-3xl flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 shadow-sm`}>
                                {cat.icon}
                            </div>
                            <h3 className="font-bold text-center text-gray-800 text-sm">{cat.title}</h3>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
