"""Máy chủ xem thử. Khác http.server ở chỗ hỗ trợ tải từng đoạn (Range) để video tua được.

Chạy:  python server.py        rồi mở http://localhost:4180
"""
import os
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def send_head(self):
        self.left = None
        match = re.fullmatch(r"bytes=(\d*)-(\d*)", self.headers.get("Range", ""))
        path = self.translate_path(self.path)
        if not match or not os.path.isfile(path) or match.groups() == ("", ""):
            return super().send_head()
        size = os.path.getsize(path)
        first, last = match.groups()
        if first:
            start, end = int(first), min(int(last or size - 1), size - 1)
        else:
            start, end = max(0, size - int(last)), size - 1
        if start > end:
            self.send_error(416)
            return None
        handle = open(path, "rb")
        handle.seek(start)
        self.left = end - start + 1
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(self.left))
        self.end_headers()
        return handle

    def copyfile(self, source, out):
        try:
            if self.left is None:
                return super().copyfile(source, out)
            while self.left > 0:
                chunk = source.read(min(65536, self.left))
                if not chunk:
                    break
                out.write(chunk)
                self.left -= len(chunk)
        except (BrokenPipeError, ConnectionError):
            pass  # trình duyệt tự ngắt khi tua video

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 4180), partial(Handler, directory=ROOT)).serve_forever()
