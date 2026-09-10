import Quartz
from Foundation import NSURL

pdf_path = 'Retail Marketing Strategy/3.mock-exam1-5.pdf'
pdf_url = NSURL.fileURLWithPath_(pdf_path)
pdf_doc = Quartz.PDFDocument.alloc().initWithURL_(pdf_url)

if pdf_doc:
    print(f"Total pages: {pdf_doc.pageCount()}")
    for i in range(min(2, pdf_doc.pageCount())):
        page = pdf_doc.pageAtIndex_(i)
        print(page.string())
else:
    print("Failed to load PDF.")
