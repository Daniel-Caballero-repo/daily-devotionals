import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  featureLabel,
  formatLongDate,
  neighbors,
  pickFeatured,
  readingMinutes,
  tampaToday,
} from "../src/lib/reading.ts";

const posts = [
  { id: "a", date: "2027-01-04" },
  { id: "b", date: "2027-01-05" },
  { id: "c", date: "2027-01-06" },
];

describe("pickFeatured", () => {
  it("chooses the reading dated today", () => {
    const picked = pickFeatured(posts, "2027-01-05");
    assert.equal(picked?.item.id, "b");
    assert.equal(picked?.kind, "today");
    assert.equal(featureLabel("today"), "Today's reading");
  });

  it("chooses the latest reading already dated", () => {
    const picked = pickFeatured(posts, "2027-01-06");
    assert.equal(picked?.item.id, "c");
    assert.equal(picked?.kind, "today");
    const later = pickFeatured(posts, "2027-02-01");
    assert.equal(later?.item.id, "c");
    assert.equal(later?.kind, "latest");
  });

  it("chooses the soonest reading when the series has not started", () => {
    const picked = pickFeatured(posts, "2026-12-05");
    assert.equal(picked?.item.id, "a");
    assert.equal(picked?.kind, "upcoming");
    assert.equal(featureLabel("upcoming"), "Up next");
  });

  it("returns null when there are no readings", () => {
    assert.equal(pickFeatured([], "2027-01-04"), null);
  });
});

describe("neighbors", () => {
  it("walks the series in date order", () => {
    assert.deepEqual(neighbors(posts, "a"), { prev: null, next: posts[1] });
    assert.equal(neighbors(posts, "b").prev?.id, "a");
    assert.equal(neighbors(posts, "b").next?.id, "c");
    assert.equal(neighbors(posts, "c").next, null);
  });
});

describe("dates and reading time", () => {
  it("formats a date without shifting the calendar day", () => {
    assert.equal(formatLongDate("2027-01-04"), "January 4, 2027");
  });

  it("builds a Tampa calendar day from parts", () => {
    const day = tampaToday("America/New_York", new Date("2026-12-05T15:00:00.000Z"));
    assert.equal(day, "2026-12-05");
  });

  it("estimates minutes from word count", () => {
    assert.equal(readingMinutes("one two three"), 1);
    assert.equal(readingMinutes(Array.from({ length: 440 }, () => "word").join(" ")), 2);
  });
});
