# cloakwp-block-data-routers

Use these data routers with WordPress block components or a DVA host. They read WordPress layout attributes without loading the block renderer. The public entry point and `@cloakwp/block-data-routers/utils` work in Node ESM.

An image with a relative path uses the registered WordPress source when available. Without one, the host receives the original path. Absolute and protocol-relative URLs pass through unchanged.
