import json
import re
import os

input_file = 'Retail Marketing Strategy/1.Assignment Week 1-6.txt'
output_file = 'mcq-app/src/data/assignment.json'

os.makedirs(os.path.dirname(output_file), exist_ok=True)

with open(input_file, 'r', encoding='utf-8') as f:
    text = f.read()

# We need to extract each question.
# They look like: "1. A retail store wants to improve... a. i and ii only b. i, iii and iv only  >>> CORRECT ANSWER <<< ..."
questions = []

# Split by numbers followed by dot and space (e.g., "1. ")
# But wait, choices are "a. ", "b. ", "c. ", "d. "
# We can use regex to find questions.
question_blocks = re.split(r'\n(?=\d+\.\s)', text)

for block in question_blocks:
    block = block.strip()
    if not block or not block[0].isdigit():
        continue
    
    # Extract question text and options
    # Options usually start with "a) ", "b) ", "c) ", "d) " or "a. ", "b. "
    # Split the block by "\n   a. " or "\n   a) " or similar.
    
    # Find the first option
    option_match = re.search(r'\n\s*a[\.\)]\s', block)
    if not option_match:
        continue
    
    q_text_raw = block[:option_match.start()].strip()
    # Remove the starting number like "1. "
    q_text = re.sub(r'^\d+\.\s*', '', q_text_raw)
    
    options_raw = block[option_match.start():].strip()
    
    # Split options
    opts = re.split(r'\n\s*([a-d])[\.\)]\s', '\n' + options_raw)
    
    options_list = []
    correct_option = None
    
    # opts will be ['', 'a', 'option a text', 'b', 'option b text'...]
    for i in range(1, len(opts), 2):
        opt_id = opts[i].strip().lower()
        opt_text = opts[i+1].strip()
        
        is_correct = '>>> CORRECT ANSWER <<<' in opt_text
        if is_correct:
            correct_option = opt_id
            opt_text = opt_text.replace('>>> CORRECT ANSWER <<<', '').strip()
            
        options_list.append({
            "id": opt_id,
            "text": opt_text,
            "is_correct": is_correct
        })
        
    questions.append({
        "id": str(len(questions) + 1),
        "text": q_text.replace('\n', ' '),
        "options": options_list,
        "correct_option": correct_option,
        "explanation": "No explanation available."
    })

print(f"Extracted {len(questions)} questions from Assignment text.")

with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(questions, f, indent=2)
