# Demo Inspector SDK

Tags storefront elements so the Demo Inspector Chrome extension can show where their data comes from.
Demo Builder copies `src/` into a storefront when the inspector is turned on.

## What the extension reads

- `data-inspector-source`: `commerce`, `catalog` or `search`
- `data-block-name`: the block's name
- `data-slot` or `data-slot-key`: the slot's name

## License

MIT
