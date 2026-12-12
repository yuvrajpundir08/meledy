import Link from "next/link";

export function Wordmark({ size = "sm" }: { size?: "sm" | "lg" }) {
  const big = size === "lg";
  return (
    <Link
      href="/"
      aria-label="Meledy home"
      className={`font-display font-extrabold tracking-[-0.04em] text-ink leading-none inline-flex items-baseline ${
        big ? "text-[clamp(4.5rem,15vw,11rem)]" : "text-3xl"
      }`}
    >
      meledy
      <span
        aria-hidden
        className={`inline-block rounded-full bg-sun ${big ? "ml-[0.06em] h-[0.16em] w-[0.16em]" : "ml-0.5 h-2 w-2"}`}
      />
    </Link>
  );
}
