import Image from "next/image";

export function OrganizationLogo({ src, name }: { src: string; name: string }) {
  // The two campus seals have dark lettering. The other marks use white type.
  const seal = src === "/iit-kgp.png" || src === "/nitj.png";

  return (
    <div
      className={`flex h-16 w-20 shrink-0 items-center justify-center rounded-xl border p-1.5 sm:h-20 sm:w-26 sm:p-2 ${
        seal ? "border-rule bg-white" : "border-ink bg-ink"
      }`}
    >
      <Image
        src={src}
        alt={`${name} logo`}
        width={104}
        height={80}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
