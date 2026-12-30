"""Page objects for ShopDesk."""
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait


def by_testid(value):
    return (By.CSS_SELECTOR, f'[data-testid="{value}"]')


class BasePage:
    def __init__(self, driver, base_url):
        self.driver = driver
        self.base_url = base_url
        self.wait = WebDriverWait(driver, 10)

    def visible(self, locator):
        return self.wait.until(EC.visibility_of_element_located(locator))

    def click(self, value):
        self.wait.until(EC.element_to_be_clickable(by_testid(value))).click()


class LoginPage(BasePage):
    def login(self, email, password):
        self.driver.get(f"{self.base_url}/#/login")
        self.visible((By.ID, "email")).send_keys(email)
        self.driver.find_element(By.ID, "password").send_keys(password)
        self.click("login-button")


class ProductsPage(BasePage):
    def search(self, text):
        self.visible(by_testid("product-search")).send_keys(text)

    def wait_for_rows(self, condition):
        """Wait until the product names satisfy the condition (the list redraws)."""
        def check(driver):
            names = [e.text for e in driver.find_elements(*by_testid("product-name"))]
            return names if names and condition(names) else False
        ignored = WebDriverWait(self.driver, 10, ignored_exceptions=[Exception])
        return ignored.until(check)
