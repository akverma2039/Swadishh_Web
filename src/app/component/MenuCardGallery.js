import Image from "next/image";

export default function MenuCardGallery({
  menuItems = [
    {
      id: 1,
      image:
        "https://res.cloudinary.com/dms5iulca/image/upload/v1754896789/images_3_isgtjm.jpg",
    },
    {
      id: 2,
      image:
        "https://res.cloudinary.com/dms5iulca/image/upload/v1754896789/images_4_n5lglo.jpg",
    },
    {
      id: 3,
      image:
        "https://res.cloudinary.com/dms5iulca/image/upload/v1754896789/images_5_byf2ae.jpg",
    },
    {
      id: 4,
      image:
        "https://res.cloudinary.com/dms5iulca/image/upload/v1754896790/HomeCookedby-Foodizen1_zxafq5.jpg",
    },
    {
      id: 5,
      image:
        "https://res.cloudinary.com/dms5iulca/image/upload/v1754896790/images_1_vwcryx.jpg",
    },
    {
      id: 6,
      image:
        "https://res.cloudinary.com/dms5iulca/image/upload/v1754896790/Beef-with-Ramen-Noodles_EXPS_FT21_22747_F_1116_1_hbuttu.jpg",
    },
    {
      id: 7,
      image:
        "https://res.cloudinary.com/dms5iulca/image/upload/v1754897091/istockphoto-588595864-612x612_t8d997.jpg",
    },
    {
      id: 8,
      image:
        "https://res.cloudinary.com/dms5iulca/image/upload/v1754897091/Friedvegggies_m0ezlj.jpg",
    },
  ],
}) {
  return (
    <section className="px-4 py-10 bg-white">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center text-orange-500 mb-8 font-sans">
        Fresh Home Made Food - <i>Ghar Ka Khaana</i>
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-xl shadow-lg bg-white cursor-pointer group transition duration-300 hover:shadow-2xl"
          >
            <div className="relative w-full h-32 sm:h-40 md:h-48 lg:h-56">
              <Image
                src={item.image}
                alt={`Food item ${item.id}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
