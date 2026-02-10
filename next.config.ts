const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com', 
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos', 
      },
    ],
  },
};

export default nextConfig;