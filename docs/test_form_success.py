import asyncio, subprocess, sys, time, socket, json
from playwright.async_api import async_playwright

PORT = 3191
def free(p):
    s = socket.socket(); r = s.connect_ex(("127.0.0.1", p)); s.close(); return r != 0

async def fill(page):
    await page.fill("#rv-name", "김힐스")
    await page.fill("#rv-phone", "01012345678")
    await page.fill("#rv-date", "2026-12-21")
    await page.select_option("#rv-time", "14:00 ~ 16:00")
    await page.select_option("#rv-type", "아파트 25평형(84㎡)")
    await page.check(".consent input[type=checkbox]")

async def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", "out"],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(40):
        if not free(PORT): break
        time.sleep(0.1)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()

            # ---- mobile success ----
            ctx = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, device_scale_factor=3)
            page = await ctx.new_page()
            sent = {}
            async def handle(route):
                sent.update(route.request.post_data_json or {})
                await route.fulfill(status=200, content_type="application/json",
                                    body=json.dumps({"success": "true", "message": "done"}))
            await page.route("**/formsubmit.co/**", handle)
            await page.goto(f"http://127.0.0.1:{PORT}/#reserve", wait_until="networkidle")
            await fill(page)
            await page.click(".form__submit")
            await page.wait_for_selector(".modal", timeout=15000)
            await page.wait_for_timeout(900)
            print("MOBILE MODAL:", await page.eval_on_selector(".modal__title", "el=>el.textContent"))
            print("PAYLOAD:", json.dumps({k: v for k, v in sent.items() if not k.startswith('_')}, ensure_ascii=False))
            await page.screenshot(path="shots/mob-form-success.png")

            # ---- desktop success ----
            d = await b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
            pg = await d.new_page()
            await pg.route("**/formsubmit.co/**", lambda r: asyncio.ensure_future(
                r.fulfill(status=200, content_type="application/json", body='{"success":"true"}')))
            await pg.goto(f"http://127.0.0.1:{PORT}/#reserve", wait_until="networkidle")
            await fill(pg)
            await pg.click(".form__submit")
            await pg.wait_for_selector(".modal", timeout=15000)
            await pg.wait_for_timeout(800)
            await pg.screenshot(path="shots/desk-form-success.png")

            # validation check: submit empty
            v = await b.new_context(viewport={"width": 1440, "height": 900})
            pv = await v.new_page()
            await pv.goto(f"http://127.0.0.1:{PORT}/#reserve", wait_until="networkidle")
            await pv.click(".form__submit")
            await pv.wait_for_timeout(400)
            errs = await pv.eval_on_selector_all(".field__err", "els=>els.map(e=>e.textContent)")
            print("VALIDATION ERRORS:", errs)
            await b.close()
    finally:
        srv.terminate()

asyncio.run(main())
