# @qwik.dev/partytown script tag case PoC

## Files

- `index.html`: main verification page
- `control-lowercase.html`: control payload using normal lowercase `<script>`
- `evil-uppercase.html`: payload using uppercase `<SCRIPT>`
- `server.cjs`: minimal local static server with COOP and COEP headers so `crossOriginIsolated` can become `true`
  - Change the PARTYTOWN_LIB variable to your partytown/lib path.

## How to run

1. In this directory, run `node server.cjs`
2. Open `http://127.0.0.1:8123/`
3. Confirm the page shows `crossOriginIsolated: true`
4. Click `Run lowercase <script> control`
5. Confirm `Payload result` stays `waiting` and `srcdocPreview` contains `type="text/partytown"`
6. Click `Run uppercase <SCRIPT> case`

## What indicates the bypass is real

- `Current status` advances beyond `requested:*` into `observed:*`, `iframe-created`, `src-set`, or `iframe-loaded`
- The lowercase control is rewritten to `type="text/partytown"` and does not execute as a normal script
- `srcdocPreview` still contains an unmodified uppercase `<SCRIPT>` tag

## Helpful DevTools checks

```js
window.crossOriginIsolated
```

```js
document.body.dataset
```

```js
document.getElementById("srcdocPreview").textContent
```


