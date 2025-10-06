import os
from playwright.sync_api import sync_playwright, expect

def run_verification(page):
    # Get the absolute path to the mock HTML file
    file_path = os.path.abspath('mock_wms.html')

    # Navigate to the local HTML file
    page.goto(f'file://{file_path}')

    # The content script should run automatically and find discrepancies.
    # The first discrepancy is "Item B". The prompt should appear for it.

    # Wait for the prompt to be visible
    prompt_locator = page.locator('.wms-prompt')
    expect(prompt_locator).to_be_visible(timeout=10000) # Increased timeout

    # Take a screenshot
    page.screenshot(path='jules-scratch/verification/verification.png')

def main():
    with sync_playwright() as p:
        extension_path = os.path.abspath('wms-extension')
        user_data_dir = '/tmp/test-user-data-dir'

        context = p.chromium.launch_persistent_context(
            user_data_dir,
            headless=True,
            args=[
                f'--disable-extensions-except={extension_path}',
                f'--load-extension={extension_path}',
                '--allow-file-access-from-files', # Allow extension to access file URLs
            ]
        )

        page = context.new_page()
        run_verification(page)
        context.close()

if __name__ == "__main__":
    main()