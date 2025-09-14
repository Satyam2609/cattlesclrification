export default function CattlesHealth() {
  const data = [
    {
      image: "/cattleshealth.png",
      title: "Health For Cattles",
      description:
        "Healthy cattle are the backbone of sustainable farming. From providing milk, meat, and other essentials, their well-being directly impacts farmers’ income and community growth. Regular health monitoring helps detect diseases early, ensures proper nutrition, and improves productivity.",
    },
    {
      image: "/cattlesfood.png",
      title: "Food for Cattles",
      description:
        "Good nutrition is the key to keeping cattle strong, productive, and disease-free. A balanced diet with green fodder, dry fodder, and essential minerals ensures better milk production, strong immunity, and healthy growth.",
    },
    {
      image: "/cattlesprecaution.png",
      title: "Cattles Precautions",
      description:
        "Taking proper precautions is the best way to protect cattle from diseases and stress. Clean housing, safe drinking water, and timely vaccinations help maintain good health. Avoid overfeeding or contaminated food, and always provide shade during hot weather.",
    },
  ];

  return (
    <div className="w-full py-10  to-white/30">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-green-800">
        🐄 Cattles Care
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-5 sm:px-10">
        {data.map((items, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-6 flex flex-col items-center text-center"
          >
            <img
              src={items.image}
              alt="cattle"
              className="h-40 w-full object-contain mb-5 rounded-xl"
            />
            <h2 className="text-xl font-bold text-green-700 mb-3">
              {items.title}
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {items.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
