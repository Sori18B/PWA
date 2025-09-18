self.addEventListener(
  "fetch", //evento fetch - el sw lo interceptaaa
  function (event) {
    if (/\.jpg$/.test(event.request.url)) {
      event.respondWith(fetch("yo.jpg")); //función fetch
    }
  }
);
