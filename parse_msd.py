import json
import re
import os
import random

def parse_file(input_file, output_file):
    with open(input_file, 'r', encoding='utf-8') as f:
        text = f.read()

    # Split answer key part
    main_text, ans_text = text.split('ANSWER KEY')
    
    # Parse answers
    answers = {}
    ans_matches = re.finditer(r'(\d+)\s*-\s*([a-d])', ans_text, re.IGNORECASE)
    for m in ans_matches:
        answers[int(m.group(1))] = m.group(2).lower()

    questions = []
    question_blocks = re.split(r'\n(?=\d+\.\s)', main_text)
    
    for block in question_blocks:
        block = block.strip()
        if not block or not block[0].isdigit():
            continue
            
        num_match = re.match(r'^(\d+)\.\s', block)
        if not num_match:
            continue
        q_num = int(num_match.group(1))
        
        option_match = re.search(r'\n\s*a[\.\)]\s', block)
        if not option_match:
            continue
            
        q_text_raw = block[:option_match.start()].strip()
        q_text = re.sub(r'^\d+\.\s*', '', q_text_raw)
        
        options_raw = block[option_match.start():].strip()
        opts = re.split(r'\n\s*([a-d])[\.\)]\s', '\n' + options_raw)
        
        options_list = []
        correct_option_letter = answers.get(q_num)
        
        for i in range(1, len(opts), 2):
            opt_id = opts[i].strip().lower()
            opt_text = opts[i+1].strip()
            
            is_correct = (opt_id == correct_option_letter)
            
            options_list.append({
                "text": opt_text,
                "is_correct": is_correct
            })
            
        # Shuffle options randomly
        random.shuffle(options_list)
        
        # Re-assign sequential ids based on new order
        new_correct_option = None
        letters = ['a', 'b', 'c', 'd', 'e', 'f']
        for idx, opt in enumerate(options_list):
            opt['id'] = letters[idx]
            if opt['is_correct']:
                new_correct_option = letters[idx]
                
        questions.append({
            "id": str(q_num),
            "text": q_text.replace('\n', ' '),
            "options": options_list,
            "correct_option": new_correct_option,
            "explanation": "No explanation available."
        })

    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(questions, f, indent=2)
    print(f"Extracted {len(questions)} questions for {output_file}")

parse_file('Mixed Signal Design/ChatGPT MCQs.txt', 'SWAYAM-TestPrep-Dev/src/data/msd_chatgpt.json')
parse_file('Mixed Signal Design/Claude MCQs.txt', 'SWAYAM-TestPrep-Dev/src/data/msd_claude.json')
