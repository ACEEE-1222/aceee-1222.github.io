"""Check static HTML links and CSS assets without making network requests."""

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.links = []
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key == "id":
                self.ids.add(value)
            if key in ("href", "src", "data-full") and value:
                self.links.append(value)


def check(root):
    pages = {path: Page(path) for path in root.rglob("*.html")}
    links = {path: page.links for path, page in pages.items()}
    for path in root.rglob("*.css"):
        links[path] = re.findall(r"""url\(['"]?([^'")]+)""", path.read_text(encoding="utf-8"))

    errors = []
    for path, targets in links.items():
        for target in targets:
            url = urlsplit(target)
            if url.scheme in ("https", "http", "mailto", "data", "tel") or url.netloc:
                continue
            local = unquote(url.path)
            if not local:
                dest = path
            elif local.startswith("/"):
                dest = (root / local.lstrip("/")).resolve()
            else:
                dest = (path.parent / local).resolve()
            if dest.is_dir():
                dest /= "index.html"
            if url.scheme or root not in dest.parents or not dest.is_file():
                errors.append(f"{path.relative_to(root)} -> {target}")
            elif url.fragment and dest in pages and unquote(url.fragment) not in pages[dest].ids:
                errors.append(f"{path.relative_to(root)} -> {target} (unknown anchor)")

    for filename in ("index.html", "cv/index.html", "assets/pdf/cv.pdf", ".nojekyll"):
        if not (root / filename).is_file():
            errors.append(f"Missing {filename}")
    if errors:
        sys.exit("\n".join(errors))
    print(f"Local links are valid across {len(pages)} pages and {len(links) - len(pages)} stylesheets.")


if __name__ == "__main__":
    check(Path(sys.argv[1]).resolve())
