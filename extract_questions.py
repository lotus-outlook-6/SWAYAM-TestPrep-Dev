import pypdf

def extract_text_from_pdf(pdf_path):
    with open(pdf_path, 'rb') as f:
        reader = pypdf.PdfReader(f)
        text = ''
        for page in reader.pages:
            text += page.extract_text() + '\n'
        return text

if __name__ == '__main__':
    text = extract_text_from_pdf('Retail Marketing Strategy/1.Assignment Week 1-6.pdf')
    with open('questions_extracted.txt', 'w') as f:
        f.write(text)
    print("Extracted text.")
