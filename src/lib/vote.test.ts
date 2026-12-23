import assert from "node:assert/strict";
import { test } from "node:test";
import { parseVote } from "./vote.ts";

const good = {
  visitorId: "3f2b8a10-5c1d-4e7f-9a6b-0123456789ab",
  videoId: "dQw4w9WgXcQ",
  useful: false,
  topic: " Photosynthesis ",
  rank: 1,
  score: 88,
  positiveShare: 0.86,
};

test("accepts a real vote and tidies the topic", () => {
  assert.deepEqual(parseVote(good), { ...good, topic: "photosynthesis" });
  assert.equal(parseVote({ ...good, positiveShare: null })?.positiveShare, null);
  assert.equal(parseVote({ ...good, topic: "x".repeat(5000) })?.topic.length, 200);
});

test("rejects anything malformed", () => {
  const bad = [
    { videoId: "sample-1" },
    { visitorId: "me" },
    { useful: "yes" },
    { topic: "  " },
    { topic: "a\0b" },
    { rank: 0 },
    { rank: 1.5 },
    { score: 101 },
    { score: NaN },
    { positiveShare: 2 },
    { positiveShare: undefined },
  ];
  for (const change of bad) assert.equal(parseVote({ ...good, ...change }), null, JSON.stringify(change));
  assert.equal(parseVote(null), null);
  assert.equal(parseVote("hi"), null);
});
