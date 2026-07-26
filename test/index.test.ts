import { describe, expect, it, vi } from "vitest";

import { mapAsyncIterable } from "../src/index.js";

async function* asyncValues(): AsyncGenerator<number, void, undefined> {
  yield 1;
  yield 2;
}

describe("mapAsyncIterable", () => {
  it("maps async values and awaits transforms in source order", async () => {
    const transform = vi.fn<(value: number, index: number) => Promise<string>>(
      async (value, index) => `${await Promise.resolve(value)}:${index}`,
    );
    const output: string[] = [];

    for await (const value of mapAsyncIterable(asyncValues(), transform)) {
      output.push(value);
    }

    expect(output).toEqual(["1:0", "2:1"]);
    expect(transform).toHaveBeenNthCalledWith(2, 2, 1);
  });

  it("accepts synchronous sources and stays lazy", async () => {
    const transform = vi.fn<(value: number, index: number) => number>(
      (value) => value * 2,
    );
    const result = mapAsyncIterable([1, 2], transform);
    expect(transform).not.toHaveBeenCalled();
    await expect(result.next()).resolves.toEqual({ value: 2, done: false });
    expect(transform).toHaveBeenCalledOnce();
    await result.return();
  });

  it("handles empty sources", async () => {
    const output: unknown[] = [];
    for await (const value of mapAsyncIterable([], String)) {
      output.push(value);
    }
    expect(output).toEqual([]);
  });
});
