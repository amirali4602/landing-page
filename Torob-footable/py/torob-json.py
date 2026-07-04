import openpyxl

mainFile = r"torob-json.xlsx"
mainF = openpyxl.load_workbook(mainFile)
mSheet = mainF['Sheet1']

f = open(r"content\rows.json", "w", encoding="utf-8")


def productScarper(num):
    main_file = r"torob-json.xlsx"
    main_f = openpyxl.load_workbook(main_file)
    my_sheet = main_f['Sheet1']
    line = "{"
    for k in range(1, 10):
        if k == 3:
            line += '"' + str(my_sheet.cell(1, k).value) + '":{'
            line += '"' + str(my_sheet.cell(1, k).value) + '":"' + str(my_sheet.cell(num, k).value) + '"'
            if my_sheet.cell(num, k).hyperlink is not None:
                line += ',"link":"' + str(my_sheet.cell(num, k).hyperlink.target) + '"}'
            else:
                line += '}'
        elif k == 2:
            line += '"' + str(my_sheet.cell(1, k).value) + '":{'
            line += '"' + str(my_sheet.cell(1, k).value) + '":"' + str(my_sheet.cell(num, k).value) + '"'
            line += ',"alt":"' + str(my_sheet.cell(num, 3).value) + '"}'
        else:
            line += '"' + str(my_sheet.cell(1, k).value) + '":"' + str(my_sheet.cell(num, k).value) + '"'
        if k != 9:
            line += ','
    line += "}"
    return line


f.write("[")
for i in range(2, mSheet.max_row + 1):
    f.write(productScarper(i))
    if i != mSheet.max_row:
        f.write(",")
f.write("]")
f.close()
