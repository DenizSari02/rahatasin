import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

type ButtonVariant = "primary" | "secondary" | "ghost" | "whatsapp" | "phone";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-navy hover:bg-accent-hover shadow-sm",
  secondary: "bg-navy text-white hover:bg-navy-700",
  ghost: "border border-navy/15 bg-white text-navy hover:bg-sand",
  whatsapp: "bg-[#128C7E] text-white hover:bg-[#0e7a6e]",
  phone: "bg-navy text-white hover:bg-navy-700",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: Props) {
  const classes = `btn-premium inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold ${variants[variant]} ${className}`;
  const isExternal = external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const content = (
    <>
      {children}
      {variant === "primary" ? (
        <span className="btn-arrow" aria-hidden="true">
          →
        </span>
      ) : null}
    </>
  );

  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`px-4 py-16 sm:px-6 lg:px-8 lg:py-24 ${className}`}>
      <Reveal className="mx-auto w-full max-w-7xl">{children}</Reveal>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">{eyebrow}</p>
      ) : null}
      <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{title}</h2>
      {description ? <p className="mt-3 text-sm leading-6 text-muted sm:text-base">{description}</p> : null}
    </div>
  );
}
