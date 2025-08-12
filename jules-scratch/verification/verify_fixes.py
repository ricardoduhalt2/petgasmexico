import asyncio
from playwright.async_api import async_playwright, expect

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # Set a mobile viewport
        await page.set_viewport_size({"width": 375, "height": 667})

        # Navigate to the local index.html file
        await page.goto(f"file://{os.path.abspath('index.html')}")

        # Wait for the page to load completely
        await page.wait_for_load_state("domcontentloaded")
        await page.wait_for_load_state("networkidle")

        # Add a longer delay to ensure all scripts have initialized
        await page.wait_for_timeout(2000)

        # Check that the mobile menu button is visible
        mobile_menu_button = page.locator(".mobile-menu-toggle")
        await expect(mobile_menu_button).to_be_visible(timeout=10000)

        # Click the mobile menu button
        await mobile_menu_button.click()

        # Add a longer delay for animations to complete
        await page.wait_for_timeout(2000)

        # Check that the mobile menu is visible
        mobile_menu = page.locator(".mobile-menu")
        await expect(mobile_menu).to_be_visible(timeout=20000)

        # Take a screenshot of the open mobile menu
        await page.screenshot(path="jules-scratch/verification/mobile_menu.png")

        await browser.close()

if __name__ == "__main__":
    import os
    asyncio.run(main())
