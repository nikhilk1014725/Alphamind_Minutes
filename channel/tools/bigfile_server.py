# Big-file upload helper (owner 2026-11-09). Serves ready/ READ-ONLY on 127.0.0.1:8765 only.
# Start before a >10 MB upload, stop (pkill -f bigfile_server.py) right after. Never bind to another address.
import http.server, functools, sys
DIR = "/Users/nikhilkumar/Movies/AlphaMind - Shorts/ready"

class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Access-Control-Allow-Headers", "*")
        super().end_headers()
    def do_OPTIONS(self):
        self.send_response(204); self.end_headers()
    def do_GET(self):
        if self.path == '/__helper.html':
            d=open('/Users/nikhilkumar/Projects/AplhaMinds/channel/tools/bigfile_helper.html','rb').read()
            self.send_response(200); self.send_header('Content-Type','text/html'); self.send_header('Content-Length',str(len(d))); self.end_headers(); self.wfile.write(d); return
        return super().do_GET()
    def do_PUT(self): self.send_error(405)
    def do_POST(self): self.send_error(405)

http.server.ThreadingHTTPServer(("127.0.0.1", 8765), functools.partial(H, directory=DIR)).serve_forever()
