import fitz
import os

practice_pdf = 'Retail Marketing Strategy/2.practice-questions.pdf'
mock_pdf = 'Retail Marketing Strategy/3.mock-exam1-5.pdf'

practice_out = 'Retail Marketing Strategy/2.practice-questions.txt'
mock_out = 'Retail Marketing Strategy/3.mock-exam1-5.txt'

def extract_pdf_to_text(pdf_path, out_path):
    doc = fitz.open(pdf_path)
    lines = []
    print(f"Extracting {pdf_path} ({len(doc)} pages)...")
    for i in range(len(doc)):
        page = doc[i]
        text = page.get_text()
        lines.append(f"--- PAGE {i+1} ---")
        lines.append(text)
    
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))
    print(f"Saved to {out_path}")

extract_pdf_to_text(practice_pdf, practice_out)
extract_pdf_to_text(mock_pdf, mock_out)
