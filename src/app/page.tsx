import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { SearchBox } from "@/components/SearchBox";

const topics = [
  "Photosynthesis",
  "Python basics",
  "Quadratic equations",
  "World War II",
  "Music theory",
  "Organic chemistry",
  "Personal finance",
  "Drawing faces",
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 pb-16 pt-[12vh] sm:px-10">
      <Wordmark size="lg" />
      <p className="mt-6 max-w-xl font-display text-2xl leading-snug text-ink sm:text-3xl">
        Free lessons on anything, ranked by the students who watched them.
      </p>

      <div className="mt-10 max-w-2xl">
        <SearchBox large />
      </div>

      <div className="mt-8 max-w-2xl">
        <p className="text-ink-soft">Or start with a topic:</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {topics.map((t) => (
            <li key={t}>
              <Link
                href={`/search?q=${encodeURIComponent(t)}`}
                className="inline-block rounded-full border-2 border-line bg-paper px-4 py-1.5 text-ink hover:border-ink"
              >
                {t}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <footer className="mt-auto pt-24 text-sm text-ink-soft">
        Everything on Meledy is free to watch and read. No paid courses, ever.
      </footer>
    </main>
  );
}
