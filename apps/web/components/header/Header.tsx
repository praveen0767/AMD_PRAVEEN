import Link from 'next/link';
import Image from 'next/image';
import FulfillmentSelector from './FulfillmentSelector';
import SearchBar from './SearchBar';
import UserActions from './UserActions';

export default function Header() {
    return (
        <header className="bg-white border-b sticky top-0 z-50 shadow-sm relative w-full">
            <div className="max-w-[1400px] mx-auto px-4 h-20 flex items-center justify-between gap-4 lg:gap-8">

                {/* Logo */}
                <Link href="/" className="flex items-center shrink-0">
                    <Image src="/logo.png" alt="WHYbY Logo" width={120} height={40} className="object-contain h-10 w-auto" priority />
                </Link>

                {/* Conditional Component Injections for Desktop/Mobile Resizing */}
                <FulfillmentSelector />
                <SearchBar />
                <UserActions />

            </div>
        </header>
    );
}
