Deno.serve(async (req) => {
  const url = new URL(req.url);
  const target = "http://185.158.249.43:2087" + url.pathname + url.search;
  
  const headers = new Headers(req.headers);
  headers.delete("host");
  
  const response = await fetch(target, {
    method: req.method,
    headers: headers,
    body: req.body,
    // @ts-ignore
    duplex: "half",
  });
  
  return new Response(response.body, {
    status: response.status,
    headers: response.headers,
  });
});
