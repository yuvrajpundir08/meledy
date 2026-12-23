import { Suspense } from "react";
import { Wordmark } from "@/components/Wordmark";
import { SearchBox } from "@/components/SearchBox";
import { ResourceRow } from "@/components/ResourceRow";
import { findResources } from "@/lib/resources";

type SP = Promise<{ q?: string | string[] }>;

export default function SearchPage({ searchParams }: { searchParams: SP }) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b-2 border-line bg-marble/90 backdrop-blur sticky top-0 z-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:gap-8 sm:px-10">
          <Wordmark />
          <div className="flex-1">
            <Suspense fallback={<SearchBox />}>
              <HeaderSearch searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10 sm:px-10">
        <Suspense fallback={<ResultsSkeleton />}>
          <Results searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}

async function readQuery(searchParams: SP) {
  const { q } = await searchParams;
  return (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
}

async function HeaderSearch({ searchParams }: { searchParams: SP }) {
  return <SearchBox defaultValue={await readQuery(searchParams)} />;
}

async function Results({ searchParams }: { searchParams: SP }) {
  const query = await readQuery(searchParams);
  if (!query) {
    return <p className="text-xl text-ink-soft">Type a subject or skill above to see the best free lessons for it.</p>;
  }
  const { resources, fallback } = await findResources(query);

  return (
    <>
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{query}</h1>
      <p className="mt-2 max-w-2xl text-ink-soft">
        {resources.length} free lessons, best first. The order comes from what students said in the comments, how many
        watched, and how many liked it.
      </p>
      {fallback && (
        <p className="mt-5 max-w-2xl rounded-2xl border-2 border-dashed border-sun bg-sun/10 px-4 py-3 text-sm text-ink">
          {fallback === "no-key"
            ? "These are sample results to show the layout. Real videos and student comments appear once Meledy is connected to YouTube."
            : "YouTube didn't answer just now, so these are sample results. Try again in a few minutes."}{" "}
          The buttons open a YouTube search for this topic.
        </p>
      )}
      {resources.length === 0 ? (
        <p className="mt-10 text-xl text-ink-soft">
          No free lessons found for this yet. Try a broader word, like “algebra” instead of a single chapter name.
        </p>
      ) : (
        <ol className="mt-8 flex flex-col gap-4">
          {resources.map((r, i) => (
            <ResourceRow key={r.id} resource={r} rank={i + 1} topic={query} canVote={!fallback} />
          ))}
        </ol>
      )}
    </>
  );
}

function ResultsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Finding lessons" className="flex flex-col gap-4">
      <div className="h-12 w-64 animate-pulse rounded-xl bg-line" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-36 animate-pulse rounded-3xl bg-line/60" />
      ))}
    </div>
  );
}
