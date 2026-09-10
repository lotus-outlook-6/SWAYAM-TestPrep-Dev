import fitz
import json

def extract_pdf_data(pdf_path):
    doc = fitz.open(pdf_path)
    output = []
    
    for page_num in range(len(doc)):
        page = doc[page_num]
        dict_text = page.get_text("dict")
        
        for block in dict_text.get("blocks", []):
            if "lines" not in block: continue
            for line in block["lines"]:
                for span in line["spans"]:
                    text = span["text"].strip()
                    if not text:
                        continue
                    color = span["color"]
                    hex_color = f"#{color:06x}" if isinstance(color, int) else str(color)
                    output.append({
                        "text": text,
                        "color": hex_color,
                        "size": span["size"],
                        "font": span["font"]
                    })
                    
    with open("pdf_spans.json", "w") as f:
        json.dump(output[:500], f, indent=2) # Only dump first 500 for inspection
    print("Extracted PDF spans.")

if __name__ == '__main__':
    extract_pdf_data("Retail Marketing Strategy/1.Assignment Week 1-6.pdf")
