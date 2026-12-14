import asyncio, subprocess, sys, time, socket
from playwright.async_api import async_playwright

PORT = 3190
def free(p):
    s = socket.socket(); r = s.connect_ex(("127.0.0.1", p)); s.close(); return r != 0

async def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", "out"],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(40):
        if not free(PORT): break
        time.sleep(0.1)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()
            ctx = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True)
            page = await ctx.new_page()
            responses = []
            page.on("response", lambda r: responses.append((r.status, r.url)) if "formsubmit" in r.url else None)
            await page.goto(f"http://127.0.0.1:{PORT}/#reserve", wait_until="networkidle")
            await page.fill("#rv-name", "홈페이지 테스트")
            await page.fill("#rv-phone", "01000000000")
            await page.fill("#rv-date", "2026-12-21")
            await page.select_option("#rv-time", "14:00 ~ 16:00")
            await page.select_option("#rv-type", "아파트 25평형(84㎡)")
            await page.check(".consent input[type=checkbox]")
            await page.screenshot(path="shots/mob-form-filled.png", full_page=False)
            await page.click(".form__submit")
            await page.wait_for_timeout(9000)
            modal = await page.query_selector(".modal")
            title = await page.eval_on_selector(".modal__title", "el => el.textContent") if modal else None
            desc = await page.eval_on_selector(".modal__desc", "el => el.textContent") if modal else None
            print("MODAL:", title)
            print("DESC:", desc)
            print("NET:", responses)
            if modal:
                await page.screenshot(path="shots/mob-form-modal.png")
            await b.close()
    finally:
        srv.terminate()

asyncio.run(main())
