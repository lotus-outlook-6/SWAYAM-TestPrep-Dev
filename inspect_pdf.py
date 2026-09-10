import fitz

pdf_path = 'Retail Marketing Strategy/2.practice-questions.pdf'
doc = fitz.open(pdf_path)

print(f"Total pages: {len(doc)}")

print("--- FIRST 2 PAGES ---")
for i in range(min(2, len(doc))):
    print(f"PAGE {i+1}:")
    print(doc[i].get_text())

print("--- LAST 2 PAGES ---")
for i in range(max(0, len(doc)-2), len(doc)):
    print(f"PAGE {i+1}:")
    print(doc[i].get_text())
