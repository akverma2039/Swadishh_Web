import Image from "next/image";

export default function WebBanner({
  imageUrl = "/banner.png", // replace with your image path
  alt = "Web Banner",
  priorityLoad = true,
}) {
  return (
    <section className="w-full">
  <div className="relative w-full">
    <Image
      src={imageUrl}
      alt={alt}
      width={1920}
      height={600}
      priority={priorityLoad}
      className="w-full h-auto object-contain object-top"
    />
  </div>
</section>
  );
}
