import Link from 'next/link';

export default function SearchBar() {
    return (
        <div className="flex-1 max-w-3xl relative w-full px-4 lg:px-6">
            <form action="/search" className="relative flex items-center w-full">
                <input
                    type="text"
                    name="query"
                    placeholder="Search products, brands, or ask our AI assistant..."
                    className="w-full py-3 px-6 pr-32 rounded-full border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 transition-all font-medium"
                />
                <button type="submit" className="absolute right-1.5 top-1 bg-blue-600 text-white rounded-full px-6 py-2 text-sm font-bold shadow-md hover:bg-blue-700 hover:scale-105 transition transform flex items-center gap-2">
                    <span className="hidden sm:inline">Search</span> 🔍
                </button>
            </form>
        </div>
    );
}
