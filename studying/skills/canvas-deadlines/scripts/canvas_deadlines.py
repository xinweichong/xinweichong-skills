#!/usr/bin/env python3
"""Upcoming Canvas deadlines as Oh My Days quick-capture messages.

Reads the Canvas planner (GET /api/v1/planner/items) with a personal access
token and prints one message per assignment, quiz or graded discussion, ready
to send to the bot one at a time, filed into the list named after its module:

    Problem Set 4 by Fri 23 Oct 11:59pm to CS2040S

Read-only: it only ever sends GET requests. The token comes from the macOS
Keychain (service "canvas-api-token", account = the Canvas host) or, failing
that, the CANVAS_TOKEN environment variable. It is never printed.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import ssl
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

KEYCHAIN_SERVICE = "canvas-api-token"
USER_AGENT = "oh-my-days-canvas-deadlines/1.0 (personal, read-only)"
MAX_MESSAGE = 200  # the bot's quick-capture limit
IMPORT_BATCH = 8  # the most tasks one /import adds
KINDS = {"assignment", "quiz", "discussion_topic"}

# Words the bot's capture grammar reads as a date or time. A title containing
# one is ambiguous to the bot, so it is removed from the title (and flagged).
WEEKDAYS = (
    r"mon(day)?|tue(s|sday)?|wed(nesday)?|thu(r|rs|rsday)?|fri(day)?|sat(urday)?|sun(day)?"
)
RISKY = re.compile(
    rf"""\b(?:
        (?:{WEEKDAYS})
      | today | tonight | tomorrow | tmr | tmrw | yesterday | noon | midnight
      | (?:next|this)\s+(?:week|month|{WEEKDAYS})
      | in\s+\d+\s+(?:day|week|month)s?
      | end\s+of\s+(?:the\s+)?(?:week|month)
      | \d{{1,2}}(?::\d{{2}})?\s*(?:am|pm)
      | \d{{1,2}}:\d{{2}}
    )\b""",
    re.IGNORECASE | re.VERBOSE,
)
MODULE_CODE = re.compile(r"\b([A-Z]{2,4}\d{4}[A-Z]{0,3})\b")


def token_for(host: str) -> str:
    try:
        found = subprocess.run(
            ["security", "find-generic-password", "-s", KEYCHAIN_SERVICE, "-a", host, "-w"],
            capture_output=True,
            text=True,
            check=False,
        )
        if found.returncode == 0 and found.stdout.strip():
            return found.stdout.strip()
    except FileNotFoundError:
        pass  # not macOS
    env = os.environ.get("CANVAS_TOKEN", "").strip()
    if env:
        return env
    sys.exit(
        f"No Canvas token found. Store one in the Keychain (service {KEYCHAIN_SERVICE!r}, "
        f"account {host!r}) or set CANVAS_TOKEN."
    )


def tls_context() -> ssl.SSLContext:
    """Verifies Canvas's certificate even where Python has no store of its own
    (python.org builds on macOS): certifi if installed, else the system bundle."""
    try:
        import certifi

        return ssl.create_default_context(cafile=certifi.where())
    except ImportError:
        pass
    context = ssl.create_default_context()
    if os.path.exists("/etc/ssl/cert.pem"):
        context.load_verify_locations(cafile="/etc/ssl/cert.pem")
    return context


def get_all(url: str, token: str) -> list[dict]:
    """Follows Canvas's Link-header pagination."""
    items: list[dict] = []
    context = tls_context()
    while url:
        request = urllib.request.Request(
            url,
            headers={
                "Authorization": f"Bearer {token}",
                "Accept": "application/json",
                "User-Agent": USER_AGENT,
            },
        )
        try:
            with urllib.request.urlopen(request, timeout=30, context=context) as response:
                items.extend(json.load(response))
                url = next_link(response.headers.get("Link", ""))
        except urllib.error.HTTPError as error:
            if error.code == 401:
                sys.exit("Canvas refused the token (401). It may have expired; make a new one.")
            sys.exit(f"Canvas returned HTTP {error.code} for {url.split('?')[0]}.")
        except urllib.error.URLError as error:
            sys.exit(f"Couldn't reach Canvas: {error.reason}.")
    return items


def next_link(header: str) -> str:
    for part in header.split(","):
        if 'rel="next"' in part:
            return part[part.find("<") + 1 : part.find(">")]
    return ""


def course_label(course: dict) -> str:
    """The module code ("CS2040S") where one can be found, else Canvas's course code."""
    for field in (course.get("course_code") or "", course.get("name") or ""):
        # "AY2627" (an academic year) has the same shape as a module code.
        codes = [c for c in MODULE_CODE.findall(field) if not c.startswith("AY")]
        if codes:
            return codes[0]
    return (course.get("course_code") or course.get("name") or "").strip()


def safe_title(title: str) -> tuple[str, bool]:
    """Removes date and time words the bot would misread; reports whether it did."""
    cleaned = RISKY.sub(" ", title)
    cleaned = re.sub(r"([(\[])\s+", r"\1", cleaned)
    cleaned = re.sub(r"\s+([)\]])", r"\1", cleaned)
    cleaned = re.sub(r"\(\)|\[\]", " ", cleaned)
    cleaned = re.sub(r"\s+", " ", cleaned).strip(" -–—:,;")
    return cleaned, cleaned != re.sub(r"\s+", " ", title).strip()


def when(due: datetime, today: datetime) -> str:
    """"Fri 23 Oct 11:59pm", with the year when it isn't this year."""
    day = f"{due:%a} {due.day} {due:%b}"
    if due.year != today.year:
        day += f" {due.year}"
    hour = due.hour % 12 or 12
    clock = f"{hour}:{due.minute:02d}" if due.minute else f"{hour}"
    return f"{day} {clock}{'am' if due.hour < 12 else 'pm'}"


def done(item: dict) -> bool:
    override = item.get("planner_override") or {}
    if override.get("marked_complete"):
        return True
    submissions = item.get("submissions")
    if isinstance(submissions, dict):
        return bool(
            submissions.get("submitted") or submissions.get("excused") or submissions.get("graded")
        )
    return False


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--host", default="canvas.nus.edu.sg")
    parser.add_argument("--days", type=int, default=120, help="how far ahead (default 120)")
    parser.add_argument("--tz", default="Asia/Singapore", help="your time zone")
    parser.add_argument("--overdue", action="store_true", help="also list unsubmitted past-due work")
    parser.add_argument("--course", action="append", default=[], help="only these module codes")
    parser.add_argument(
        "--list",
        dest="to_list",
        help="file every task into this one list instead of its module's list",
    )
    parser.add_argument(
        "--no-module-lists",
        action="store_true",
        help="lead the title with the module code instead of filing into a module list",
    )
    parser.add_argument(
        "--one-per-message",
        action="store_true",
        help="one message per task instead of /import batches",
    )
    parser.add_argument("--fixture", help=argparse.SUPPRESS)  # offline testing
    args = parser.parse_args()

    zone = ZoneInfo(args.tz)
    now = datetime.now(zone)
    start = now - timedelta(days=60) if args.overdue else now
    end = now + timedelta(days=args.days)

    if args.fixture:
        with open(args.fixture) as f:
            data = json.load(f)
        courses, items = data["courses"], data["items"]
    else:
        token = token_for(args.host)
        base = f"https://{args.host}/api/v1"
        courses = get_all(f"{base}/courses?enrollment_state=active&per_page=100", token)
        query = urllib.parse.urlencode(
            {"start_date": start.isoformat(), "end_date": end.isoformat(), "per_page": 100}
        )
        items = get_all(f"{base}/planner/items?{query}", token)

    labels = {c["id"]: course_label(c) for c in courses if "id" in c}
    wanted = {c.upper() for c in args.course}
    skipped = {"submitted": 0, "no due date": 0, "other courses": 0, "too long": 0}
    rows: list[tuple[datetime, str, str | None]] = []
    seen: set[tuple[str, int]] = set()

    for item in items:
        if item.get("plannable_type") not in KINDS:
            continue
        key = (item["plannable_type"], item.get("plannable_id"))
        if key in seen:
            continue
        seen.add(key)
        plannable = item.get("plannable") or {}
        due_raw = plannable.get("due_at") or item.get("plannable_date")
        if not due_raw:
            skipped["no due date"] += 1
            continue
        due = datetime.fromisoformat(due_raw.replace("Z", "+00:00")).astimezone(zone)
        if due < start or due > end:
            continue
        if done(item):
            skipped["submitted"] += 1
            continue
        course = labels.get(item.get("course_id")) or (item.get("context_name") or "").strip()
        if wanted and course.upper() not in wanted:
            skipped["other courses"] += 1
            continue
        title, changed = safe_title(plannable.get("title") or plannable.get("name") or "")
        if not title:
            title, changed = "Assignment", True
        # Each module has a list of its own name in the bot; an unknown list name
        # would fold into the title, so --no-module-lists keeps the code there instead.
        if args.to_list:
            message = f"{course} {title} by {when(due, now)} to {args.to_list}".strip()
        elif course and not args.no_module_lists:
            message = f"{title} by {when(due, now)} to {course}"
        else:
            message = f"{course} {title} by {when(due, now)}".strip()
        if len(message) > MAX_MESSAGE:
            skipped["too long"] += 1
            continue
        original = plannable.get("title") or plannable.get("name") if changed else None
        rows.append((due, message, original))

    rows.sort(key=lambda r: r[0])
    upcoming = [r for r in rows if r[0] >= now]
    overdue = [r for r in rows if r[0] < now]

    def show(group: list[tuple[datetime, str, str | None]]) -> None:
        if args.one_per_message:
            for _, message, original in group:
                print(message)
                if original:
                    print(f"  ↳ shortened from: {original}")
            return
        # Each batch is one message to the bot: /import, then its lines.
        batches = [group[i : i + IMPORT_BATCH] for i in range(0, len(group), IMPORT_BATCH)]
        for n, batch in enumerate(batches, 1):
            print(f"## Batch {n} of {len(batches)}")
            print("/import")
            for _, message, _original in batch:
                print(message)
            print()
        for _, message, original in group:
            if original:
                print(f"↳ {message.split(' by ')[0]}: shortened from {original}")

    print(f"# {len(upcoming)} upcoming from {args.host}, through {end:%a %-d %b %Y}\n")
    show(upcoming)
    if args.overdue:
        print(f"\n# {len(overdue)} past due and not submitted\n")
        show(overdue)
    notes = ", ".join(f"{n} {why}" for why, n in skipped.items() if n)
    if notes:
        print(f"\n# Skipped: {notes}")


if __name__ == "__main__":
    main()
