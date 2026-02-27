
import os
from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # Get absolute path to index.html
        cwd = os.getcwd()
        filepath = f"file://{cwd}/index.html"

        # Mock Firebase
        page.route("**/firebase-app-compat.js", lambda route: route.fulfill(
            status=200,
            content_type="application/javascript",
            body="window.firebase = { initializeApp: () => {}, database: () => ({ ref: (path) => ({ on: (event, cb) => { window._listeners = window._listeners || {}; window._listeners[path] = cb; }, once: (event, cb) => { if(path.startsWith('users/')) cb({ val: () => ({ pass: 'IBM99ibm' }) }); else cb({ val: () => ({}) }); }, set: () => {}, update: () => {}, remove: () => {} }) }) };"
        ))
        page.route("**/firebase-database-compat.js", lambda route: route.fulfill(
            status=200,
            content_type="application/javascript",
            body=""
        ))

        page.goto(filepath)

        # Login as Admin
        page.fill("#userIn", "Admin")
        page.fill("#passIn", "IBM99ibm")
        page.click("button:has-text('Sign In')")

        # Wait for app to show and admin tabs to be visible
        page.wait_for_selector("#admin-tabs", state="visible")

        # Trigger teams update to populate the table (so we have something to see)
        page.evaluate("""
            if (window._listeners && window._listeners['teams']) {
                window._listeners['teams']({ val: () => ({
                    t1: { id: 't1', name: 'Liverpool', group: 'A', history: ['W', 'D', 'L', 'W', 'W'] },
                    t2: { id: 't2', name: 'Arsenal', group: 'B', history: ['W', 'W', 'W', 'W', 'W'] }
                }) });
            }
        """)

        # Wait a bit for render
        page.wait_for_timeout(500)

        # Click on Team Admin tab to ensure it's visible
        page.click("text=👥 Team Admin")
        page.wait_for_timeout(500)

        # Take screenshot
        page.screenshot(path="verification/admin_teams_table.png")
        print("Screenshot saved to verification/admin_teams_table.png")

        browser.close()

if __name__ == "__main__":
    run()
