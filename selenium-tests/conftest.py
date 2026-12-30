import os

import pytest
from selenium import webdriver

from pages import LoginPage, ProductsPage


@pytest.fixture
def base_url():
    return os.getenv("BASE_URL", "http://localhost:8080")


@pytest.fixture
def driver():
    options = webdriver.ChromeOptions()
    options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--window-size=1280,900")
    browser = webdriver.Chrome(options=options)
    yield browser
    browser.quit()


@pytest.fixture
def login_page(driver, base_url):
    return LoginPage(driver, base_url)


@pytest.fixture
def products_page(driver, base_url):
    return ProductsPage(driver, base_url)
