from selenium import webdriver
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.support.ui import Select
import time
import pyautogui
import os
import openpyxl
from selenium.common.exceptions import NoSuchElementException
def check_exists_by_css(css):
    try:
        webdriver.find_element(By.CSS_SELECTOR,css)
    except NoSuchElementException:
        return False
    return True

options = Options()
options.add_argument("start-maximized")
prefs = {"profile.default_content_setting_values.notifications": 2}
options.add_experimental_option("prefs", prefs)
browser = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)

main_file = r"C:\Users\amira\Downloads\Customers (1).xlsx"
main_f = openpyxl.load_workbook(main_file)
m_sheet = main_f['Sheet 1']
browser.get("https://operator.yuzmart.com")
def login():
    time.sleep(5)
    searchUsername = browser.find_element(By.XPATH,'//*[@name="UserName"]')
    searchUsername.send_keys('37012_amirali')
    searchPassword = browser.find_element(By.XPATH,'//*[@name="Password"]')
    searchPassword.send_keys('13820608')
    searchPassword.send_keys(Keys.ENTER)

def productScarpper(num):
    main_name = r"C:\Users\amira\Downloads\Customers (1).xlsx"
    main_wb = openpyxl.load_workbook(main_name)
    main_sheet = main_wb['Sheet 1']
    ID = main_sheet.cell(num, 1).value
    link = "https://operator.yuzmart.com/fa/customer/{0}/edit".format(ID)
    if True:
        browser.get(link)

        try:
            time.sleep(5)
            changed = main_sheet.cell(num, 22)
            customer_group = main_sheet.cell(num, 23)
            customer_group.value = browser.find_element(By.CSS_SELECTOR,"#main-container > div.app.flex-row > div > div:nth-child(2) > div > div > div.card-body > div > div > div > div > div > div > div").text
            t = browser.find_element(By.CSS_SELECTOR,"#main-container > div.app.flex-row > div > div:nth-child(2) > div > div > div.card-body > div:nth-child(1) > div > div > div > div")
            t.click()
            time.sleep(5)
            while "خارج از رشت" not in customer_group.value:
                t = browser.find_element(By.CSS_SELECTOR,"#main-container > div.app.flex-row > div > div:nth-child(2) > div > div > div.card-body > div:nth-child(1) > div > div > div > div")
                t.click()
                time.sleep(5)
                try:
                    t2 = browser.find_element(By.CSS_SELECTOR, "#react-select-2-option-0")
                    t2.click()
                except:
                    print("select-2")
                try:
                    t2 = browser.find_element(By.CSS_SELECTOR, "#react-select-5-option-0")
                    t2.click()
                except:
                    print("select-5")
                customer_group.value = browser.find_element(By.CSS_SELECTOR,"#main-container > div.app.flex-row > div > div:nth-child(2) > div > div > div.card-body > div > div > div > div > div > div > div").text

            changed.value = "+"
            time.sleep(2)
            browser.find_element(By.CSS_SELECTOR,"#main-container > div.app.flex-row > div > div:nth-child(2) > div > div > div.card-body > div:nth-child(2) > div > button").click()
            time.sleep(2)

        except:
            print("product with id of " + str(num) + "didn't get loaded in excel")
    main_wb.save("Customers (2).xlsx")

login()
for i in range(2, m_sheet.max_row + 1):
    productScarpper(i)
main_f.save("Customers (3).xlsx")
