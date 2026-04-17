import Link from 'next/link';

interface SectionHeadingProps {
    title: string;
    icon?: string;
    viewAllLink?: string;
    viewAllText?: string;
}

export default function SectionHeading({ title, icon, viewAllLink, viewAllText = "View All" }: SectionHeadingProps) {
    return (
        <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-black tracking-tight text-gray-900 flex items-center gap-2">
                {icon && <span className="text-3xl">{icon}</span>}
                {title}
            </h2>
            {viewAllLink && (
                <Link href={viewAllLink} className="text-blue-600 font-bold text-sm hover:underline">
                    {viewAllText}
                </Link>
            )}
        </div>
    );
}
