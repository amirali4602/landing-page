from selenium import webdriver
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
import time
import pyautogui
import os
import openpyxl

options = Options()
options.add_argument("start-maximized")
prefs = {"profile.default_content_setting_values.notifications": 2}
options.add_experimental_option("prefs", prefs)
browser = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)

mainFile = r"torob-json.xlsx"
mainF = openpyxl.load_workbook(mainFile)
mSheet = mainF['Sheet1']


def PersianNumber(text):
    text = text.replace("٫", "")
    acomp = False
    a = ""
    b = ""
    first = False
    for k in range(len(text)):

        if not acomp and 1776 <= ord(text[k]) <= 1785:
            a += str(ord(text[k]) - 1776)
            first = True
        elif acomp and 1776 <= ord(text[k]) <= 1785:
            b += str(ord(text[k]) - 1776)
        elif first:
            acomp = True
    arr = [a, b]
    return arr


def productScarpper(num):
    main_file = r"torob-json.xlsx"
    main_f = openpyxl.load_workbook(main_file)
    m_sheet = main_f['Sheet1']
    link = m_sheet.cell(num, 10).value
    if True:
        browser.get(link)

        try:
            # title = mSheet.cell(num,3)
            price = m_sheet.cell(num, 11)
            base_price = m_sheet.cell(num, 13)
            base_price1 = m_sheet.cell(num, 14)
            min_p = m_sheet.cell(num, 4)
            max_p = m_sheet.cell(num, 5)
            # brand = mSheet.cell(num,5)
            # kg    = mSheet.cell(num,6)
            # image = mSheet.cell(num,7)

            # title.value = browser.find_element_by_css_selector("h1").text
            price.value = browser.find_element(By.CSS_SELECTOR,
                                               "#layout-wrapp > div> div > div > div > div > div > div > div.price > div").text
            arr = PersianNumber(price.value)
            base_price.value = arr[0]
            base_price1.value = arr[1]
            if base_price1.value == "":
                base_price1.value = arr[0]
            if base_price.value == "":
                base_price.value = min_p.value
                base_price1.value = max_p.value
            min_p.value = base_price.value
            max_p.value = base_price1.value
            # brand.value = browser.find_element_by_css_selector("#layout-wrapp > div > div > div > div > div > div > div > div:nth-child(2) > div:nth-child(2)").text
            # kg.value    = browser.find_element_by_css_selector("#layout-wrapp > div > div > div > div > div > div > div > div:nth-child(5) > div:nth-child(2)").text
            # image.value = browser.find_element_by_css_selector("#layout-wrapp > div > div > div > div > div > div > div > div > div > span > img").get_attribute("src")

        except:
            print("product with id of " + str(num) + "didn't get loaded in excel")
    main_f.save("torob-json.xlsx")


for i in range(2, mSheet.max_row + 1):
    productScarpper(i)
mainF.save("torobC.xlsx")
