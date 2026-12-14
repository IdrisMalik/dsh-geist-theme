"""Install the packed plugin and exercise it in a disposable DSH Web profile."""

import argparse
import os
from pathlib import Path
import re
import subprocess
import tempfile
import time

from playwright.sync_api import TimeoutError as PlaywrightTimeout
from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]


def wait_for_url(process, log):
    for _ in range(60):
        match = re.search(r"^dsh web: (http://127\.0\.0\.1:[^\s]+)", log.read_text(), re.M)
        if match:
            return match[1]
        if process.poll() is not None:
            break
        time.sleep(1)
    raise RuntimeError("DSH Web did not start")


def luminance(color):
    channels = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in channels]
    return sum(a * b for a, b in zip(linear, (0.2126, 0.7152, 0.0722), strict=True))


def contrast(left, right):
    low, high = sorted((luminance(left), luminance(right)))
    return (high + 0.05) / (low + 0.05)


def exercise(browser, url):
    page = browser.new_page(locale="en-US", color_scheme="light")
    page.set_default_timeout(8000)
    page.goto(url)
    style = page.locator("style[data-geist-theme]")
    expect(style).to_have_count(1, timeout=15000)

    preview = page.get_by_role("dialog", name="Preview Notice")
    welcome = page.get_by_role("dialog", name="Get started")
    menu = page.get_by_role("button", name="Account menu")
    try:
        menu.click(trial=True, timeout=3000)
    except PlaywrightTimeout:
        if preview.is_visible():
            preview.get_by_role("button", name="Continue").click()
        try:
            menu.click(trial=True, timeout=3000)
        except PlaywrightTimeout:
            welcome.get_by_role("button", name="Close").click()
    menu.click()
    page.get_by_role("menuitem", name="Settings").click()
    page.get_by_role("button", name="Light", exact=True).click()
    selected = page.get_by_role("button", name="Light", exact=True)
    tokens = selected.evaluate("""node => {
      const css = getComputedStyle(node);
      return Object.fromEntries([
        'appearance-selected-border', 'appearance-selected-fill', 'link',
        'markdown-code-block', 'bg-base'
      ].map(name => [name, css.getPropertyValue('--dsw-alias-' + name).trim()]));
    }""")
    ratios = {
        "selected outline / fill": contrast(tokens["appearance-selected-border"], tokens["appearance-selected-fill"]),
        "selected outline / base": contrast(tokens["appearance-selected-border"], tokens["bg-base"]),
        "search link / card": contrast(tokens["link"], tokens["markdown-code-block"]),
    }
    for label, ratio in ratios.items():
        minimum = 4.5 if label == "search link / card" else 3
        assert ratio >= minimum, f"{label}: {ratio:.3f}:1 < {minimum}:1"
        print(f"{label}: {ratio:.2f}:1")

    page.get_by_role("button", name="English", exact=True).click()
    page.get_by_text("中文", exact=True).click()
    expect(page.locator("html")).to_have_attribute("lang", "zh-CN")
    page.get_by_role("button", name="Geist 主题", exact=True).click()
    expect(page.get_by_role("heading", name="Geist 主题", exact=True)).to_be_visible()

    switch = page.get_by_role("switch")
    expect(switch).to_have_attribute("aria-checked", "true")
    switch.focus()
    page.keyboard.press("Space")
    expect(switch).to_have_attribute("aria-checked", "false")
    expect(style).to_have_count(0)
    page.reload()
    expect(page.locator("style[data-geist-theme-surface]")).to_have_count(1)
    expect(style).to_have_count(0)
    print("Packaged plugin loaded, translated live, and kept the keyboard toggle off after reload.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dsh", default="dsh")
    parser.add_argument("--chromium", help="Optional path to a local Chromium executable.")
    args = parser.parse_args()
    dsh = str(Path(args.dsh).resolve()) if "/" in args.dsh else args.dsh
    with tempfile.TemporaryDirectory(prefix="geist-theme-smoke-") as scratch:
        directory = Path(scratch)
        environment = dict(
            os.environ,
            HOME=scratch,
            DSH_HOME=str(directory / "dsh"),
            XDG_CONFIG_HOME=str(directory / "config"),
            XDG_DATA_HOME=str(directory / "data"),
            XDG_CACHE_HOME=str(directory / "cache"),
        )
        subprocess.run(["npm", "pack", "--ignore-scripts", "--pack-destination", scratch], cwd=ROOT, check=True)
        (package,) = directory.glob("*.tgz")
        subprocess.run(
            [dsh, "plugin", "--profile", "web", "add", "--ignore-scripts", f"file:{package}"],
            cwd=directory, env=environment, check=True,
        )
        log = directory / "server.log"
        with log.open("w") as output, subprocess.Popen(
            [dsh, "--profile", "web", "--host", "127.0.0.1", "--port", "0", "--no-open"],
            cwd=directory, env=environment, stdout=output, stderr=subprocess.STDOUT,
        ) as process:
            try:
                url = wait_for_url(process, log)
                with sync_playwright() as playwright:
                    browser = playwright.chromium.launch(executable_path=args.chromium)
                    try:
                        exercise(browser, url)
                    finally:
                        browser.close()
            finally:
                process.terminate()
                try:
                    process.wait(timeout=5)
                except subprocess.TimeoutExpired:
                    process.kill()


if __name__ == "__main__":
    main()
