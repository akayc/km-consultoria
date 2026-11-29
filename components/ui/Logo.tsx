import Image from "next/image";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <Image src="/images/logo.png" alt="" width={32} height={22} className="h-6 w-auto" />
      <span className="text-base font-semibold tracking-tight">{site.name}</span>
    </span>
  );
}
