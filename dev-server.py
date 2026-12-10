"""Local preview server for the ESC website.

Run from this folder:   python dev-server.py      then open http://localhost:8080

Works like `python -m http.server`, plus:
  * /news/<slug> and /insights/<slug> serve article.html (the same rewrite Netlify does, see netlify.toml)
  * no browser caching, so edits show on a normal refresh
"""
import http.server
import os
import re
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "ESC_Complete_Website")
ARTICLE_URL = re.compile(r"^/(news|insights)/[a-z0-9-]+/?(\?.*)?$")


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=SITE, **kwargs)

    def _rewrite(self):
        if ARTICLE_URL.match(self.path):
            self.path = "/article.html"

    def do_GET(self):
        self._rewrite()
        super().do_GET()

    def do_HEAD(self):
        self._rewrite()
        super().do_HEAD()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()


if __name__ == "__main__":
    print(f"ESC website running at http://localhost:{PORT}  (Ctrl+C to stop)")
    http.server.ThreadingHTTPServer(("", PORT), Handler).serve_forever()
