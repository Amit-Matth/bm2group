export async function generateMetadata({ params }) {
  const slug = params.slug;
  const venturesData = {
    "bm2-sipware": {
      title: "BM2 Sipware",
      description: "BM2 Sipware – New Era of Gifting. Vibrant, durable, print-on-demand artwork that is personal, expressive, and built to turn everyday items into special moments.",
    },
    "bm2-levelup": {
      title: "BM2 LevelUp",
      description: "BM2 LevelUp – An upcoming venture from BM2 Group. Launch details will be shared soon.",
    },
    "bm2-pdfhub": {
      title: "BM2 PDFHub",
      description: "BM2 PDFHub – An upcoming venture from BM2 Group. Launch details will be shared soon.",
    },
    "bm2-innovation": {
      title: "BM2 Innovation",
      description: "BM2 Innovation – An upcoming venture from BM2 Group focused on technology and innovation. Launch details will be shared soon.",
    },
  };

  const venture = venturesData[slug] || { title: "Venture", description: "Explore this venture from BM2 Group." };

  return {
    title: venture.title,
    description: venture.description,
    keywords: [venture.title, "BM2 Group", "Venture", "Technology", "Innovation", "Digital Platform"],
    openGraph: {
      title: `${venture.title} | BM2 Group`,
      description: venture.description,
      type: "website",
    },
  };
}