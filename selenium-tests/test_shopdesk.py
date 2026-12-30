from pages import by_testid


def test_admin_can_log_in(login_page):
    login_page.login("admin@shopdesk.test", "Admin123!")
    assert login_page.visible(by_testid("current-role")).text.lower() == "admin"


def test_wrong_password_shows_error(login_page):
    login_page.login("admin@shopdesk.test", "wrong-password")
    assert login_page.visible(by_testid("login-error")).text


def test_search_filters_products(login_page, products_page):
    login_page.login("admin@shopdesk.test", "Admin123!")
    products_page.search("mouse")
    names = products_page.wait_for_rows(lambda n: all("mouse" in x.lower() for x in n))
    assert names


def test_viewer_cannot_create_products(login_page):
    login_page.login("viewer@shopdesk.test", "Viewer123!")
    login_page.visible(by_testid("product-table"))
    assert not login_page.driver.find_elements(*by_testid("create-product-button"))
