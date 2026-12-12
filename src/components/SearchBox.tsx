import Form from "next/form";

export function SearchBox({ defaultValue = "", large = false }: { defaultValue?: string; large?: boolean }) {
  return (
    <Form action="/search" role="search" className="w-full">
      <label htmlFor="q" className="sr-only">
        What do you want to learn?
      </label>
      <div
        className={`flex items-center gap-2 rounded-2xl bg-paper border-2 border-ink/90 shadow-[6px_6px_0_0_var(--color-ink)] focus-within:shadow-[6px_6px_0_0_var(--color-sun)] transition-shadow ${
          large ? "p-2 pl-5" : "p-1.5 pl-4"
        }`}
      >
        <input
          id="q"
          name="q"
          type="search"
          required
          defaultValue={defaultValue}
          placeholder="Search any subject or skill"
          autoComplete="off"
          className={`min-w-0 flex-1 bg-transparent text-ink placeholder:text-ink-soft/70 outline-none ${
            large ? "text-xl py-2" : "text-base py-1.5"
          }`}
        />
        <button
          type="submit"
          className={`shrink-0 rounded-xl bg-ink text-marble font-bold hover:bg-ink/90 ${
            large ? "px-6 py-3 text-lg" : "px-4 py-2"
          }`}
        >
          Find lessons
        </button>
      </div>
    </Form>
  );
}
