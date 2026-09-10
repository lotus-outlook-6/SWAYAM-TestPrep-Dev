import fitz
import json
import re

def extract_questions_answers(pdf_path):
    doc = fitz.open(pdf_path)
    questions = []
    
    current_question = None
    current_option = None
    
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
                    
                    # Check if it's a question number (e.g., "1.", "10.")
                    if re.match(r'^\d+\.$', text):
                        if current_question:
                            questions.append(current_question)
                        current_question = {
                            "id": text.replace('.', ''),
                            "text": "",
                            "options": [],
                            "correct_option": None,
                            "explanation": "No explanation available."
                        }
                        continue
                        
                    # Check if it's an option (e.g., "a.", "b.", "c.", "d.")
                    if re.match(r'^[a-d]\.$', text) and current_question:
                        current_option = {
                            "id": text.replace('.', ''),
                            "text": "",
                            "is_correct": False
                        }
                        current_question["options"].append(current_option)
                        continue
                        
                    # Add text to question or option
                    if current_option:
                        current_option["text"] += text + " "
                        # If color is red (#ee0000) or anything not blackish
                        if hex_color not in ["#000000", "#231f20", "#211d1e"]:
                            current_option["is_correct"] = True
                            current_question["correct_option"] = current_option["id"]
                    elif current_question:
                        current_question["text"] += text + " "
                        
    if current_question:
        questions.append(current_question)
        
    # Clean up trailing spaces
    for q in questions:
        q["text"] = q["text"].strip()
        for o in q["options"]:
            o["text"] = o["text"].strip()
            
    with open("questions.json", "w") as f:
        json.dump(questions, f, indent=2)
    print(f"Extracted {len(questions)} questions.")

if __name__ == '__main__':
    extract_questions_answers("Retail Marketing Strategy/1.Assignment Week 1-6.pdf")
