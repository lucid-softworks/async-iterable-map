# @lucid-softworks/async-iterable-map

Lazily transform synchronous or asynchronous iterable sources. Async transforms
are awaited sequentially to preserve source order and backpressure.

```ts
import { mapAsyncIterable } from "@lucid-softworks/async-iterable-map";

for await (const user of mapAsyncIterable(ids, fetchUser)) {
  // ...
}
```
