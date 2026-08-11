
export default function StoreStats() {
  const stats = [
    {
      value: "10K+",
      label: "Happy Customers",
    },
    {
      value: "4.9★",
      label: "Customer Rating",
    },
    {
      value: "500+",
      label: "Premium Products",
    },
  ];

  return (
    <section className="px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-5xl grid-cols-3 divide-x rounded-2xl border bg-white py-5 shadow-sm">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-xl font-bold text-indigo-600 sm:text-2xl">
              {stat.value}
            </p>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

