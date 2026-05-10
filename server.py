"""
SPA-aware static file server.
Serves real files as-is. For anything else, serves index.html
so the client-side router can handle the route.
"""

import http.server
import os

PORT = 8080
ROOT = os.path.dirname(os.path.abspath(__file__))

class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        path = self.translate_path(self.path)
        if not os.path.exists(path) or (os.path.isdir(path) and not os.path.exists(os.path.join(path, 'index.html'))):
            self.path = '/index.html'
        return super().do_GET()

if __name__ == '__main__':
    with http.server.HTTPServer(('', PORT), SPAHandler) as server:
        print(f'SPA server running at http://localhost:{PORT}')
        server.serve_forever()
