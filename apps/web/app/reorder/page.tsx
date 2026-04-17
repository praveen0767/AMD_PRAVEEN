import Link from 'next/link';

export default function ReorderPage() {
    return (
        <div className="w-full max-w-5xl mx-auto px-4 py-12 min-h-[50vh]">
            <div className="flex flex-col md:flex-row items-center justify-between border-b pb-6 mb-8 gap-4">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Reorder past items</h1>
                    <p className="text-gray-500 font-medium mt-1">Quickly add items you've bought before to your cart.</p>
                </div>

                {/* Search inside past orders */}
                <div className="relative w-full md:w-64">
                    <input
                        type="text"
                        placeholder="Search past purchases..."
                        className="w-full py-2 px-4 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                </div>
            </div>

            <div className="bg-white border rounded-3xl p-12 text-center shadow-sm">
                <div className="text-8xl opacity-30 mb-6 grayscale mix-blend-luminosity">🛒</div>
                <h2 className="text-2xl font-black text-gray-900 mb-2">You haven't bought anything yet!</h2>
                <p className="text-gray-500 font-medium mb-8 max-w-md mx-auto">When you make a purchase, the items will show up here so you can easily reorder your essentials.</p>
                <Link href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition shadow-md">
                    Start Shopping
                </Link>
            </div>
        </div>
    );
}
