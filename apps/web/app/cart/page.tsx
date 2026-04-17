import Link from 'next/link';

export default function CartPage() {
    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-black text-gray-900 mb-8">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="flex-1 space-y-4">
                    {[1, 2].map((item) => (
                        <div key={item} className="bg-white border rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start shadow-sm">
                            <div className="w-32 h-32 bg-gray-50 border rounded-xl flex items-center justify-center text-4xl shrink-0">
                                📦
                            </div>
                            <div className="flex-1 space-y-2 text-center sm:text-left">
                                <h3 className="font-bold text-lg text-gray-900">Premium E-commerce Essential Item</h3>
                                <p className="text-sm text-gray-500 line-clamp-1">Color: Midnight Blue | Size: Standard</p>
                                <div className="text-green-600 font-bold text-sm">In Stock</div>

                                <div className="flex items-center justify-center sm:justify-start gap-4 pt-2">
                                    <select className="border border-gray-200 rounded p-1 text-sm bg-gray-50 font-medium">
                                        <option>1</option>
                                        <option>2</option>
                                    </select>
                                    <button className="text-sm font-semibold text-blue-600 hover:text-blue-800 border-l border-gray-200 pl-4">Delete</button>
                                    <button className="text-sm font-semibold text-blue-600 hover:text-blue-800 border-l border-gray-200 pl-4">Save for later</button>
                                </div>
                            </div>
                            <div className="text-right shrink-0">
                                <p className="text-2xl font-black text-gray-900">₹2,499</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary Checkout Panel */}
                <div className="w-full lg:w-96 shrink-0">
                    <div className="bg-gray-50 border rounded-3xl p-6 shadow-sm sticky top-24">
                        <h2 className="text-xl font-black text-gray-900 mb-4">Order Summary</h2>

                        <div className="space-y-3 pb-4 border-b text-sm font-medium text-gray-600">
                            <div className="flex justify-between">
                                <span>Items (2):</span>
                                <span>₹4,998</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Delivery:</span>
                                <span className="text-green-600 font-bold">FREE</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-end pt-4 mb-6">
                            <span className="font-bold text-gray-900 text-lg">Order Total:</span>
                            <span className="font-black text-3xl text-gray-900">₹4,998</span>
                        </div>

                        <Link href="/checkout" className="block w-full bg-yellow-400 hover:bg-yellow-500 text-yellow-900 text-center font-black py-4 rounded-xl transition transform hover:scale-[1.02]">
                            Proceed to secure Checkout
                        </Link>

                        <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                            <span>🔒 100% Safe Pay</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
