/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "cdn.pixabay.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/group-companies/swiss-farms/:path*",
        destination: "/group-companies/swiss-farm/:path*",
        permanent: true,
      },
      {
        source: "/group-companies/swiss-farms",
        destination: "/group-companies/swiss-farm",
        permanent: true,
      },
      {
        source: "/group-companies/swissfarms/:path*",
        destination: "/group-companies/swiss-farm/:path*",
        permanent: true,
      },
      {
        source: "/group-companies/swissfarms",
        destination: "/group-companies/swiss-farm",
        permanent: true,
      },
      {
        source: "/group-companies/national-agricalture/:path*",
        destination: "/group-companies/national-agricultural/:path*",
        permanent: true,
      },
      {
        source: "/group-companies/national-agricalture",
        destination: "/group-companies/national-agricultural",
        permanent: true,
      },
      {
        source: "/group-companies/vetvac-pharma/:path*",
        destination: "/group-companies/Vetvacpharma/:path*",
        permanent: true,
      },
      {
        source: "/group-companies/vetvac-pharma",
        destination: "/group-companies/Vetvacpharma",
        permanent: true,
      },
      {
        source: "/walton/:path*",
        destination: "/group-companies/walton-consultants-contracting/:path*",
        permanent: true,
      },
      {
        source: "/walton",
        destination: "/group-companies/walton-consultants-contracting",
        permanent: true,
      },
      {
        source: "/walton-consultants/:path*",
        destination: "/group-companies/walton-consultants-contracting/:path*",
        permanent: true,
      },
      {
        source: "/walton-consultants",
        destination: "/group-companies/walton-consultants-contracting",
        permanent: true,
      },
      {
        source: "/group-companies/tdrc/:path*",
        destination: "/group-companies/TDRC/:path*",
        permanent: true,
      },
      {
        source: "/group-companies/tdrc",
        destination: "/group-companies/TDRC",
        permanent: true,
      },
      {
        source: "/group-companies/max-pak-corporation/:path*",
        destination: "/group-companies/max-pak-corrpration/:path*",
        permanent: true,
      },
      {
        source: "/group-companies/max-pak-corporation",
        destination: "/group-companies/max-pak-corrpration",
        permanent: true,
      },
      {
        source: "/group-companies/max-pak/:path*",
        destination: "/group-companies/max-pak-corrpration/:path*",
        permanent: true,
      },
      {
        source: "/group-companies/max-pak",
        destination: "/group-companies/max-pak-corrpration",
        permanent: true,
      },
      {
        source: "/montewest-dairy-pharma/:path*",
        destination: "/group-companies/montewest-dairy-pharma/:path*",
        permanent: true,
      },
      {
        source: "/montewest-dairy-pharma",
        destination: "/group-companies/montewest-dairy-pharma",
        permanent: true,
      },
      {
        source: "/montewest",
        destination: "/group-companies/montewest-dairy-pharma",
        permanent: true,
      },
      {
        source: "/group-companies/montewest/:path*",
        destination: "/group-companies/montewest-dairy-pharma/:path*",
        permanent: true,
      },
      {
        source: "/group-companies/montewest",
        destination: "/group-companies/montewest-dairy-pharma",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
