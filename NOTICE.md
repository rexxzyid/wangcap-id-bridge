# NOTICE

`@rexxhayanasidev/wangcap-id-bridge` is the Rust/WebAssembly core for
[elaina-baileys](https://github.com/rexxzyid/elaina-baileys).

## Lineage

1. Started as a rebuild of [`whatsapp-rust-bridge`](https://github.com/jlucaso1/whatsapp-rust-bridge) 0.5.5.
2. Version 2.0.0 upgrades the Rust sources to the core published by
   [`baileys-core`](https://github.com/WhiskeySockets/Baileys/tree/master/packages/core) 0.6.1
   (WhiskeySockets/Baileys), which vendors `wacore`.
3. `vendor/whatsapp-rust` vendors `whatsapp-rust` 0.9.0 from
   [`whatsapp-rust`](https://github.com/oxidezap/whatsapp-rust) for local Cargo path dependencies.
4. The VoIP bindings under `src/voip_bridge` are adapted from
   [`baileys-voip`](https://github.com/WhiskeySockets/Baileys/tree/master/packages/voip) 0.1.3
   (WhiskeySockets/Baileys).

License: MIT. Copyright notices retained in [LICENSE](LICENSE).

Attribution for consumers: elaina-baileys by RexxHayanasi,
https://github.com/rexxzyid/elaina-baileys, package `@rexxhayanasidev/elaina-baileys`.
