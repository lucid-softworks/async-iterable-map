export type AsyncIterableMapper<TValue, TOutput> = (
  value: TValue,
  index: number,
) => TOutput | PromiseLike<TOutput>;

/** Lazily transforms sync or async source values in sequence. */
export async function* mapAsyncIterable<TValue, TOutput>(
  values: AsyncIterable<TValue> | Iterable<TValue>,
  transform: AsyncIterableMapper<TValue, TOutput>,
): AsyncGenerator<TOutput, void, undefined> {
  let index = 0;
  for await (const value of values) {
    yield transform(value, index);
    index += 1;
  }
}
