export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.pathname === "/googlefe825bc6daf4693b.html") {
    return new Response("google-site-verification: googlefe825bc6daf4693b.html\n", {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  }
  return context.next();
}
