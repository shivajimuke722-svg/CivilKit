from pathlib import Path
from playwright.sync_api import sync_playwright
from math import isclose
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport={"width":360,"height":780})
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(Path(__file__).with_name("index.html").resolve().as_uri())
    def check(*expected):
        actual=[float(t.split()[0]) for t in page.locator('strong').all_text_contents()]
        assert len(actual)==len(expected) and all(isclose(a,b,rel_tol=1e-6) for a,b in zip(actual,expected)),actual
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    for i,pair in enumerate([(0.00125,5/3),(.000416666667,.625),(.00015625,5/48),(.000104166667,25/384)]):
        page.select_option('select',index=i)
        check(*pair)
    page.click('text=Concrete')
    check(316.8,6.336,.44,.88)
    page.click('text=BBS')
    check(18,15.98065)
    page.click('#add')
    check(36,31.9613)
    page.click('text=Remove')
    page.locator('input').nth(1).fill('1.5')
    assert 'whole' in page.inner_text('#answer')
    page.click('text=Formulas')
    for i,n in enumerate([6,49.05,1800,300,450000000,4/19.62*10]):
        page.select_option('select',index=i)
        check(n)
    page.locator('input').first.fill('')
    assert 'positive' in page.inner_text('#answer')
    assert not errors,errors
    browser.close()
    print('Passed')
