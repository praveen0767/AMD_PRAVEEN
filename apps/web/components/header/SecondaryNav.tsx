import Link from 'next/link';
import DepartmentsMenu from './DepartmentsMenu';
import ServicesMenu from './ServicesMenu';

export default function SecondaryNav() {
    return (
        <div className="bg-white border-b shadow-sm w-full relative z-40">
            <div className="max-w-[1400px] mx-auto px-4 h-12 flex justify-between items-center text-[13px] font-bold text-gray-700 overflow-visible">

                <div className="flex items-center gap-6">
                    {/* Interactive Dropdown: Departments */}
                    <DepartmentsMenu />

                    {/* Quick Links */}
                    <Link href="/c/deals" className="text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-full transition flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-red-500">
                        🎟️ Deals
                    </Link>
                    <Link href="/c/groceries" className="hover:bg-gray-100 px-3 py-1.5 rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-300">Groceries</Link>
                    <Link href="/c/new" className="hover:bg-gray-100 px-3 py-1.5 rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-300">New Arrivals</Link>
                    <Link href="/c/bestsellers" className="hover:bg-gray-100 px-3 py-1.5 rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-300 hidden sm:inline-block">Best Sellers</Link>
                    <Link href="/c/electronics" className="hover:bg-gray-100 px-3 py-1.5 rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-300 hidden md:inline-block">Electronics</Link>
                    <Link href="/c/fashion" className="hover:bg-gray-100 px-3 py-1.5 rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-300 hidden lg:inline-block">Fashion</Link>
                    <Link href="/c/home" className="hover:bg-gray-100 px-3 py-1.5 rounded-full transition focus:outline-none focus:ring-2 focus:ring-gray-300 hidden lg:inline-block">Home & Living</Link>
                </div>

                {/* Essential Services (Aligned Right) */}
                <ServicesMenu />

            </div>
        </div>
    );
}
