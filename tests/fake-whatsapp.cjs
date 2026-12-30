// Loaded into the test server: sends WhatsApp calls to a local stand-in.
const realFetch = globalThis.fetch
globalThis.fetch = (url, options) =>
  realFetch(typeof url === 'string' ? url.replace('https://graph.facebook.com', 'http://127.0.0.1:55001') : url, options)
