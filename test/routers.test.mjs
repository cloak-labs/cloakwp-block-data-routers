import assert from "node:assert/strict";
import { test } from "node:test";
import { registerHooks } from "node:module";

test("the public routers load without block traversal or editor plugins", async () => {
  const hooks = registerHooks({
    resolve(name, context, next) {
      assert.ok(
        ![
          "cloakwp/blocks",
          "@cloakui/block-renderer",
          "@cloakwp/container",
        ].includes(name),
        "Unexpected renderer dependency " + name,
      );
      return next(name, context);
    },
  });
  try {
    const { spacerDataRouter, imageDataRouter, getColumnWidths } =
      await import("@cloakwp/block-data-routers");
    const utils = await import("@cloakwp/block-data-routers/utils");
    assert.equal(utils.getColumnWidths, getColumnWidths);
    assert.deepEqual(getColumnWidths([{}, {}]), [50, 50]);
    const block = { name: "core/spacer", attrs: { height: 12 } };
    assert.equal(spacerDataRouter(block).style.height, 12);
    assert.equal(
      spacerDataRouter({ ...block, __cloakBlockStyles: true }).style.height,
      undefined,
    );
    for (const url of [
      "/photo.jpg",
      "//cdn.test/photo.jpg",
      "https://cdn.test/photo.jpg",
    ]) {
      assert.equal(
        imageDataRouter({ name: "core/image", attrs: { url } }).src,
        url,
      );
    }
  } finally {
    hooks.deregister();
  }
});
