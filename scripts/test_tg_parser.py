"""Mirror of the /api/telegram route parser, to validate against saved HTML."""
import re
import html as _html


def decode_entities(s: str) -> str:
    return _html.unescape(s)


def text_from_html(h: str) -> str:
    t = re.sub(r"<br\s*/?>", "\n", h, flags=re.I)
    t = re.sub(r"</p>", "\n", t, flags=re.I)
    t = re.sub(r"<a [^>]*>(.*?)</a>", r"\1", t, flags=re.I | re.S)
    t = re.sub(r"<[^>]+>", "", t)
    t = decode_entities(t)
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r"\n{3,}", "\n\n", t).strip()
    return t


def parse(html: str, channel: str):
    name = (re.search(r'<meta property="og:title" content="([^"]*)"', html) or [None, channel])[1]
    bio = (re.search(r'<meta property="og:description" content="([^"]*)"', html) or [None, None])[1]
    wraps = re.findall(
        r'<div class="tgme_widget_message_wrap[^"]*">[\s\S]*?(?=<div class="tgme_widget_message_wrap|</section>)',
        html,
    )
    msg = None
    # iterate from the last wrap backwards — skip media-only posts with no text
    for w in reversed(wraps):
        text_html = re.search(
            r'<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)</div>', w
        )
        dt = re.search(r'<time[^>]*datetime="([^"]*)"[^>]*>([^<]*)</time>', w)
        link = re.search(r'<a class="tgme_widget_message_date"[^>]*href="([^"]*)"', w)
        text = text_from_html(text_html.group(1)) if text_html else ""
        if text:
            msg = {
                "text": text,
                "date": dt.group(1) if dt else None,
                "dateLabel": dt.group(2) if dt else None,
                "link": link.group(1) if link else None,
            }
            break
    return {
        "channel": {"name": name, "username": channel, "bio": decode_entities(bio) if bio else None},
        "message": msg,
        "wrap_count": len(wraps),
    }


if __name__ == "__main__":
    for label, path, ch in [
        ("durov (control, has posts)", "/tmp/tg_durov.html", "durov"),
        ("vaan_one (target, expect null)", "/tmp/tg_main.html", "vaan_one"),
    ]:
        try:
            h = open(path, encoding="utf-8").read()
        except FileNotFoundError:
            print(f"{label}: file missing")
            continue
        r = parse(h, ch)
        print(f"\n=== {label} ===")
        print(f"  wrap_count: {r['wrap_count']}")
        print(f"  channel.name: {r['channel']['name']}")
        print(f"  channel.bio: {(r['channel']['bio'] or '')[:90]}")
        m = r["message"]
        if m:
            print(f"  message.date: {m['date']}")
            print(f"  message.dateLabel: {m['dateLabel']}")
            print(f"  message.link: {m['link']}")
            print(f"  message.text ({len(m['text'])} chars): {m['text'][:200]!r}")
        else:
            print("  message: None (no posts)")
