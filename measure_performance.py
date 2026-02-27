
import asyncio
from playwright.async_api import async_playwright
import os

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # Console logging
        page.on("console", lambda msg: print(f"BROWSER: {msg.text}"))

        # Get absolute path to index.html
        cwd = os.getcwd()
        filepath = f"file://{cwd}/index.html"

        # Mock Firebase
        await page.route("**/firebase-app-compat.js", lambda route: route.fulfill(
            status=200,
            content_type="application/javascript",
            body="window.firebase = { initializeApp: () => {}, database: () => ({ ref: (path) => ({ on: (event, cb) => { window._listeners = window._listeners || {}; window._listeners[path] = cb; }, once: (event, cb) => { if(path.startsWith('users/')) cb({ val: () => ({ pass: 'IBM99ibm' }) }); else cb({ val: () => ({}) }); }, set: () => {}, update: () => {}, remove: () => {} }) }) };"
        ))
        await page.route("**/firebase-database-compat.js", lambda route: route.fulfill(
            status=200,
            content_type="application/javascript",
            body=""
        ))

        await page.goto(filepath)

        # Login as Admin
        await page.fill("#userIn", "Admin")
        await page.fill("#passIn", "IBM99ibm")
        await page.click("button:has-text('Sign In')")

        # Wait for app to show
        await page.wait_for_selector("#app", state="visible")

        print("Logged in as Admin. Injecting spy...")

        # Spy on renderAdminTeamsTable
        await page.evaluate("""
            window.renderCount = 0;
            const originalRender = window.renderAdminTeamsTable;
            window.renderAdminTeamsTable = function(teams) {
                console.log("renderAdminTeamsTable called with:", teams);
                window.renderCount++;
                if (teams) {
                    if (originalRender) originalRender(teams);
                } else {
                    console.log("Skipping original render because teams is null");
                }
            };
        """)

        print("Spy injected. Triggering updates...")

        # 1. Teams update (This sets globalTeams)
        await page.evaluate("""
            console.log("Triggering teams update...");
            if (window._listeners && window._listeners['teams']) {
                window._listeners['teams']({ val: () => ({ t1: { id: 't1', name: 'Team A', group: 'A', history: [] } }) });
            } else {
                console.log("No teams listener found!");
            }
        """)

        # 2. Matches update (This also triggers renderAdminTeamsTable in the buggy code)
        await page.evaluate("""
            console.log("Triggering matches update...");
            if (window._listeners && window._listeners['matches']) {
                window._listeners['matches']({ val: () => ({ m1: { id: 'm1', home: 'Team A', away: 'Team B' } }) });
            } else {
                console.log("No matches listener found!");
            }
        """)

        # Check count
        count = await page.evaluate("window.renderCount")
        print(f"renderAdminTeamsTable called {count} times")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())
