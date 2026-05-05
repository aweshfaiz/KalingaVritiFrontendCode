type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: number;
};

const certificates: Certificate[] = [
  {
    id: "award-1",
    title: "Best Classical Dancer Award",
    issuer: "National Dance Academy",
    year: 2023,
  },
  {
    id: "award-2",
    title: "Young Artist Fellowship",
    issuer: "Ministry of Culture",
    year: 2022,
  },
];

export default async function AwardCertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // ✅ THIS IS THE FIX

  const certificate = certificates.find((c) => c.id === id);

  if (!certificate) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500">Certificate not found</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center py-16">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-xl w-full text-center">
        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#f4c430] flex items-center justify-center text-xl">
          🏅
        </div>

        <h1 className="text-2xl font-semibold mb-1">
          {certificate.title}
        </h1>

        <p className="text-gray-500 mb-6">
          Issued by {certificate.issuer} • {certificate.year}
        </p>

        <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 mb-6">
          Certificate Preview
        </div>

        <button className="w-full bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white py-2.5 rounded-lg font-medium">
          Download Certificate
        </button>
      </div>
    </div>
  );
}
