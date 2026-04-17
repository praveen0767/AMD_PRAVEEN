/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    swcMinify: true,
    images: {
        domains: [
            "cdn.dummyjson.com",
            "dummyjson.com",
            "fakestoreapi.com",
            "images.unsplash.com"
        ],
        remotePatterns: [
            { protocol: 'https', hostname: 'cdn.dummyjson.com' },
            { protocol: 'https', hostname: 'dummyjson.com' },
            { protocol: 'https', hostname: 'fakestoreapi.com' },
            { protocol: 'https', hostname: 'images.unsplash.com' }
        ],
    },
};

module.exports = nextConfig;
