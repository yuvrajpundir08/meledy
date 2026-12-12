import type { Resource } from "./types";
import { sampleResults } from "./sample";

export type SearchResult = { resources: Resource[]; isSample: boolean };

/** Single entry point for finding resources. Live sources plug in here. */
export async function findResources(query: string): Promise<SearchResult> {
  return { resources: sampleResults(query), isSample: true };
}
