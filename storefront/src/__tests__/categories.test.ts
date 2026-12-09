import { describe, it, expect } from "vitest";
import { CATEGORIES, categoryMatchTags, categoriesWithProducts } from "@/config/categories";

describe("categoryMatchTags", () => {
  it("expands a merged category to all of its match tags", () => {
    expect(categoryMatchTags("robotics-coding")).toEqual(["robotics", "coding"]);
  });

  it("falls back to the id itself for a single-tag category", () => {
    expect(categoryMatchTags("chemistry")).toEqual(["chemistry"]);
  });

  it("falls back to the id for an unknown/legacy id so old links still resolve", () => {
    expect(categoryMatchTags("robotics")).toEqual(["robotics"]);
    expect(categoryMatchTags("coding")).toEqual(["coding"]);
  });
});

describe("CATEGORIES", () => {
  it("has unique ids", () => {
    const ids = CATEGORIES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("merges robotics and coding into a single category", () => {
    const ids = CATEGORIES.map((c) => c.id);
    expect(ids).toContain("robotics-coding");
    expect(ids).not.toContain("robotics");
    expect(ids).not.toContain("coding");
  });
});

describe("categoriesWithProducts", () => {
  const ids = (products: { tags?: string[] }[]) =>
    categoriesWithProducts(products).map((c) => c.id);

  it("hides a category until a product is tagged into it", () => {
    const products = [{ tags: ["category:chemistry"] }, { tags: ["category:astronomy"] }];
    expect(ids(products)).not.toContain("maths-logic");
    expect(ids([...products, { tags: ["category:maths-logic"] }])).toContain("maths-logic");
  });

  it("shows a merged category when any of its tags has a product", () => {
    expect(ids([{ tags: ["category:coding"] }])).toEqual(["robotics-coding"]);
  });

  it("keeps the configured order", () => {
    const all = CATEGORIES.map((c) => ({ tags: (c.matchTags ?? [c.id]).map((t) => `category:${t}`) }));
    expect(ids([...all].reverse())).toEqual(CATEGORIES.map((c) => c.id));
  });

  it("ignores untagged products", () => {
    expect(ids([{}, { tags: [] }, { tags: ["new"] }])).toEqual([]);
  });
});
