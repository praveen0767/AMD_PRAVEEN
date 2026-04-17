import React from 'react';
import Link from 'next/link';
import ProductCard from './ProductCard';
import { normalizeProduct } from '@/lib/normalizeProduct';

// Enhanced Schema interfaces
interface UISchema {
    type: string;
    items?: any[];
    content?: string;
    text?: string;
    title?: string;
    subtitle?: string;
    message?: string;
    actionUrl?: string;
    actionText?: string;
    theme?: 'dark' | 'light';
    components?: UISchema[];
}

export default function DynamicRenderer({ schema }: { schema: UISchema | null }) {
    // console.log("[DynamicRenderer] Rendering schema type:", schema?.type);

    if (!schema) {
        return <div className="p-8 text-center text-gray-400 animate-pulse font-medium">Waiting for AI UI injection...</div>;
    }

    // Dashboard Summary
    if (schema.type === 'dashboard_summary' && schema.components) {
        return (
            <div className="space-y-8">
                {schema.components.map((comp, idx) => (
                    <DynamicRenderer key={idx} schema={comp} />
                ))}
            </div>
        );
    }

    // Component: Header
    if (schema.type === 'header') {
        return <h2 className="text-2xl font-black tracking-tight text-gray-900 border-l-4 border-blue-600 pl-4">{schema.text || schema.title}</h2>;
    }

    // Component: Metric Grid
    if (schema.type === 'metric_grid' && schema.items) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {schema.items.map((item, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">{item.label}</p>
                        <div className="flex items-end gap-2 mt-2">
                            <p className="text-4xl font-black tracking-tighter text-gray-900">{item.value}</p>
                            <span className={`text-sm font-bold mb-1 ${item.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                                {item.trend === 'up' ? '↗️' : '↘️'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    // Component: Hero Banner (Promo Block)
    if (schema.type === 'hero_banner') {
        return (
            <div className={`rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between shadow-xl relative overflow-hidden ${schema.theme === 'light' ? 'bg-amber-100 text-amber-900' : 'bg-gradient-to-br from-indigo-900 to-purple-800 text-white'}`}>
                <div className="relative z-10 max-w-xl space-y-6">
                    <span className="bg-yellow-400 text-yellow-900 px-4 py-1 font-bold text-xs uppercase tracking-wider rounded-full shadow-md">Featured Promotion</span>
                    <h1 className="text-4xl md:text-5xl font-black leading-tight drop-shadow-sm">{schema.title || 'Exclusive Deals Today'}</h1>
                    <p className="text-lg opacity-90">{schema.subtitle || 'Generated specifically for you by our AI engines.'}</p>
                    {(schema.actionUrl || schema.actionText) && (
                        <Link href={schema.actionUrl || '/search'} className={`inline-block px-8 py-4 rounded-full font-black text-lg hover:scale-105 transition transform shadow-lg ${schema.theme === 'light' ? 'bg-amber-900 text-white hover:bg-amber-800' : 'bg-white text-indigo-900 hover:bg-indigo-50'}`}>
                            {schema.actionText || 'Shop Now →'}
                        </Link>
                    )}
                </div>
                <div className="relative z-10 mt-8 md:mt-0 text-9xl transform md:-rotate-6 hover:rotate-0 transition duration-500 hover:scale-110 drop-shadow-2xl">
                    🛍️
                </div>
            </div>
        );
    }

    // Component: Product Grid / Rail
    if ((schema.type === 'product_grid' || schema.type === 'product_rail') && schema.items) {
        return (
            <div className="space-y-8">
                {schema.title && <h2 className="text-3xl font-black tracking-tight text-gray-900 border-b pb-4">{schema.title}</h2>}
                <div className={`grid gap-8 ${schema.type === 'product_rail' ? 'grid-cols-2 md:grid-cols-4 lg:grid-cols-5' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5'}`}>
                    {schema.items.map((rawProduct, idx) => {
                        const product = normalizeProduct({
                            ...rawProduct,
                            title: rawProduct.title || rawProduct.name, // Handle agent's "name" vs "title"
                            source: 'stitch'
                        });
                        return <ProductCard key={product.id || idx} product={product} />;
                    })}
                </div>
            </div>
        );
    }

    // Component: Text / Content
    if (schema.type === 'text') {
        return (
            <div className="p-6 bg-blue-50 border border-blue-100 rounded-2xl text-blue-900 font-medium shadow-sm">
                {schema.content || schema.text}
            </div>
        );
    }

    // Universal Fallbacks
    if (schema.type === 'error_state' || schema.type === 'empty_state') {
        return (
            <div className="text-center py-16 bg-white border border-gray-100 rounded-3xl shadow-sm">
                <div className="text-5xl mb-4 opacity-50">⚠️</div>
                <p className="text-gray-900 font-bold text-lg">{schema.message || "No data available"}</p>
                <p className="text-gray-500 mt-2 text-sm">Our AI assistants are currently reviewing this.</p>
            </div>
        );
    }

    // console.warn("[DynamicRenderer] Unknown schema type encountered:", schema.type);
    return (
        <div className="p-6 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl text-gray-500 font-medium text-sm flex items-center justify-center gap-2">
            <span className="text-xl">🧰</span>
            Component Type <span className="font-mono bg-gray-200 px-2 py-0.5 rounded text-gray-700">{schema.type}</span> is missing from the renderer.
        </div>
    );
}
