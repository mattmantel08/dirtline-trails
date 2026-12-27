from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as api:
    browser = api.chromium.launch()
    page = browser.new_page(permissions=['geolocation'],geolocation=dict(latitude=43,longitude=-80))
    page.goto(Path('index.html').resolve().as_uri())
    page.click('#demo')
    stats = page.inner_text('#stats')
    assert '10m 0s' in stats
    with page.expect_download() as download:
        page.click('#out')
    page.reload()
    page.set_input_files('#file',download.value.path())
    page.wait_for_selector('polyline')
    assert page.inner_text('#stats') == stats
    page.on('dialog',lambda d:d.accept('Loop'))
    page.click('#save')
    page.reload()
    page.select_option('#rides','0')
    assert page.inner_text('#stats') == stats
    page.click('#follow')
    page.wait_for_selector('#guide',timeout=3000)
    page.click('#rec')
    page.wait_for_function("track.flat().length===1",timeout=3000)
    browser.close()
