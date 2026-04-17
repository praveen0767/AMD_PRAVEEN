export default function FulfillmentSelector() {
    return (
        <div className="hidden lg:flex flex-col justify-center px-6 border-l border-r border-gray-100 h-full">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">How do you want your items?</span>
            <div className="flex items-center gap-3 mt-1">
                <button className="flex items-center gap-1.5 text-sm font-bold text-blue-800 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-200 hover:bg-blue-100 transition shadow-sm">
                    🛵 Delivery
                </button>
                <div className="h-4 w-px bg-gray-300"></div>
                <button className="flex items-center gap-1.5 text-sm font-bold text-gray-600 hover:text-gray-900 transition">
                    🏬 Pickup
                </button>
            </div>
        </div>
    );
}
