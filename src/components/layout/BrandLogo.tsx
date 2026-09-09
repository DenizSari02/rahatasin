import Link from "next/link";
import { company } from "@/lib/company";

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span
        className={`relative flex h-10 w-10 items-center justify-center rounded-lg ${
          light ? "bg-white/10 ring-1 ring-white/20" : "bg-navy"
        }`}
      >
        <span className="text-lg font-black leading-none text-accent">R</span>
      </span>
      <span className="leading-tight">
        <span className={`block text-sm font-bold tracking-tight ${light ? "text-white" : "text-navy"}`}>
          {company.companyName}
        </span>
        <span className={`block text-[11px] ${light ? "text-white/70" : "text-muted"}`}>Ticari Yük Talep Platformu</span>
      </span>
    </Link>
  );
}
