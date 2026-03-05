import fitz
import sys

doc = fitz.open(r"c:\Users\Tude\orchids-projects\orchids-presentation-deck\References\PROJETO CRM INTEGRADO - PATRÍCIA TEIXEIRA PT-2026012810195911.pdf")
for page in doc:
    text = page.get_text()
    print(text)
    print("---PAGE BREAK---")
doc.close()
