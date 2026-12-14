import asyncio, subprocess, time, os, sys, socket
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PREFIX = os.environ.get("SHOT_PREFIX", "shots")
OUT = os.path.join(ROOT, "out")
PORT = 3180

def free(port):
    s = socket.socket(); r = s.connect_ex(("127.0.0.1", port)); s.close(); return r != 0

async def main():
    server = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", OUT],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(50):
        if not free(PORT): break
        time.sleep(0.1)
    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch()
            # ---------- desktop ----------
            d = await browser.new_page(viewport={"width":1440,"height":900}, device_scale_factor=2)
            await d.goto(f"http://127.0.0.1:{PORT}/", wait_until="networkidle")
            await d.wait_for_timeout(1200)
            # scroll through to trigger reveals
            h = await d.evaluate("document.body.scrollHeight")
            for y in range(0, h, 700):
                await d.evaluate(f"window.scrollTo(0,{y})"); await d.wait_for_timeout(90)
            await d.evaluate("window.scrollTo(0,0)"); await d.wait_for_timeout(600)
            await d.screenshot(path="docs/preview-desktop.png", full_page=True)
            await d.screenshot(path=f"{PREFIX}/desk-hero.png")
            band = await d.query_selector("section.band")
            if band: await band.screenshot(path=f"{PREFIX}/desk-band.png")
            foot = await d.query_selector("footer.footer")
            if foot: await foot.screenshot(path=f"{PREFIX}/desk-footer.png")
            await d.add_style_tag(content="header.header,.mobilebar{display:none !important}")
            for sec in ["overview","location","complex","plan","premium","price","reserve"]:
                el = await d.query_selector(f"#{sec}")
                if el: await el.screenshot(path=f"{PREFIX}/desk-{sec}.png")
            # ---------- mobile ----------
            m = await browser.new_page(viewport={"width":390,"height":844}, device_scale_factor=3, is_mobile=True, has_touch=True)
            await m.goto(f"http://127.0.0.1:{PORT}/", wait_until="networkidle")
            await m.wait_for_timeout(1000)
            h2 = await m.evaluate("document.body.scrollHeight")
            for y in range(0, h2, 600):
                await m.evaluate(f"window.scrollTo(0,{y})"); await m.wait_for_timeout(80)
            await m.evaluate("window.scrollTo(0,0)"); await m.wait_for_timeout(600)
            await m.screenshot(path="docs/preview-mobile.png", full_page=True)
            await m.screenshot(path=f"{PREFIX}/mob-hero.png")
            await m.add_style_tag(content="header.header,.mobilebar{display:none !important}")
            for sec in ["overview","location","complex","plan","price","reserve"]:
                el = await m.query_selector(f"#{sec}")
                if el: await el.screenshot(path=f"{PREFIX}/mob-{sec}.png")
            # diagnostics
            for name, page in (("desktop", d), ("mobile", m)):
                info = await page.evaluate("""() => {
                  const docW = document.documentElement.clientWidth;
                  const over = [...document.querySelectorAll('body *')].filter(el => {
                    const r = el.getBoundingClientRect();
                    return r.width > 0 && (r.right > docW + 1.5 || r.left < -1.5);
                  }).slice(0,8).map(el => el.className || el.tagName);
                  return {scrollW: document.documentElement.scrollWidth, docW, over};
                }""")
                print(name, info)
            await browser.close()
    finally:
        server.terminate()

asyncio.run(main())
