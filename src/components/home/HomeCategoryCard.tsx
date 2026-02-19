import Link from "next/link";
import Image from "next/image";
import { HomeSection } from "@/data/homeCategories";

interface HomeCategoryCardProps {
  section: HomeSection;
}

export default function HomeCategoryCard({ section }: HomeCategoryCardProps) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
      <h2 className="text-lg font-bold mb-4">
        {section.title}
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {section.items.map((item, index) => (
          <div key={index} className="group cursor-pointer">
            <div className="relative w-full aspect-square overflow-hidden rounded-lg">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <p className="text-sm mt-2 text-gray-700 line-clamp-2">
              {item.name}
            </p>
          </div>
        ))}
      </div>

      <Link
        href={`/search?q=${encodeURIComponent(section.search)}`}
        className="text-blue-600 text-sm mt-4 inline-block hover:underline"
      >
        Explore all
      </Link>
    </div>
  );
}
