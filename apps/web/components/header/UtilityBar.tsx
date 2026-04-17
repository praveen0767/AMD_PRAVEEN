import Link from 'next/link';

export default function UtilityBar() {
    return (
        <div className="bg-[#1e293b] text-gray-200 text-xs py-1.5 hidden md:block">
            <div className="max-w-[1400px] mx-auto px-4 flex justify-between items-center">
                <div className="flex gap-4 font-medium">
                    <Link href="/seller" className="hover:text-white cursor-pointer transition">Sell on WHYbY</Link>
                    <Link href="/help" className="hover:text-white cursor-pointer transition">Customer Service</Link>
                    <Link href="/orders" className="hover:text-white cursor-pointer transition">Track Order</Link>
                </div>
                <div className="flex gap-4 font-medium">
                    <span className="hover:text-white cursor-pointer transition">Download App</span>
                    <span className="flex items-center gap-1">📍 Delivering to: <span className="font-bold text-white cursor-pointer underline decoration-dotted">Mumbai 400001</span></span>
                </div>
            </div>
        </div>
    );
}
