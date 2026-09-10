import json
import re
import os

def parse_practice_file(input_path, output_path):
    if not os.path.exists(input_path):
        print(f"File not found: {input_path}")
        return

    with open(input_path, 'r', encoding='utf-8') as f:
        text = f.read()

    # Find all question markers (e.g. "Q1.", "Q2.", or just "1.") at the start of a line
    q_matches = list(re.finditer(r'(?:(?<=\n)|^)Q?(\d+)[\.:]\s*', text))
    
    results = []
    global_id = 1
    
    has_inline_answers = '>>> CORRECT ANSWER' in text
    
    if has_inline_answers:
        for i in range(len(q_matches)):
            start_idx = q_matches[i].end()
            end_idx = q_matches[i+1].start() if i + 1 < len(q_matches) else len(text)
            content = text[start_idx:end_idx].strip()
            content = re.sub(r'--- PAGE \d+ ---', '', content).strip()
            
            opt_matches = list(re.finditer(r'(?:^|\n)\s*([A-Da-d])[\.\)]', content))
            if not opt_matches:
                continue
                
            q_text = content[:opt_matches[0].start()].strip()
            options = []
            correct_option = None
            explanation = "No explanation available."
            
            for j in range(len(opt_matches)):
                opt_start = opt_matches[j].end()
                opt_end = opt_matches[j+1].start() if j + 1 < len(opt_matches) else len(content)
                letter = (opt_matches[j].group(1)).lower()
                opt_text = content[opt_start:opt_end].strip()
                
                if '>>> CORRECT ANSWER' in opt_text:
                    correct_option = letter
                    opt_text = re.sub(r'>>> CORRECT ANSWER.*?(?:<<<|<)', '', opt_text).strip()
                    
                if 'NOTE:' in opt_text:
                    parts = opt_text.split('NOTE:', 1)
                    opt_text = parts[0].strip()
                    explanation = explanation + '\nNOTE: ' + parts[1].strip() if explanation != "No explanation available." else 'NOTE: ' + parts[1].strip()
                    
                opt_text = re.sub(r'\n*\s*(?:(?:WEEK|MOCK EXAM)\s*\d+)?\s*={3,}.*', '', opt_text, flags=re.IGNORECASE|re.DOTALL).strip()
                opt_text = re.sub(r'END OF ANSWER KEY', '', opt_text).strip()
                
                if j == len(opt_matches) - 1:
                    parts = opt_text.split('\n', 1)
                    opt_text = parts[0].strip()
                    if len(parts) > 1:
                        explanation = parts[1].strip()
                else:
                    opt_text = opt_text.replace('\n', ' ').strip()
                
                options.append({
                    "id": letter,
                    "text": opt_text,
                    "is_correct": False
                })
            
            if len(options) == 4 and correct_option:
                for opt in options:
                    if opt["id"] == correct_option:
                        opt["is_correct"] = True
                
                results.append({
                    "id": str(global_id),
                    "text": q_text,
                    "options": options,
                    "correct_option": correct_option,
                    "explanation": explanation
                })
                global_id += 1
                
    else:
        q_dict = {}
        a_dict = {}
        for i in range(len(q_matches)):
            start_idx = q_matches[i].end()
            end_idx = q_matches[i+1].start() if i + 1 < len(q_matches) else len(text)
            
            q_num = int(q_matches[i].group(1))
            content = text[start_idx:end_idx].strip()
            content = re.sub(r'--- PAGE \d+ ---', '', content).strip()
            
            if re.match(r'^[A-Da-d][\.\)]', content) or len(content.split('\n')) <= 3:
                if q_num in q_dict:
                    a_dict[q_num] = content
                else:
                    q_dict[q_num] = content
            else:
                if q_num in q_dict:
                    a_dict[q_num] = content
                else:
                    q_dict[q_num] = content
                    
        for q_num in sorted(q_dict.keys()):
            q_content = q_dict[q_num]
            opt_matches = list(re.finditer(r'(?:^|\n)\s*([A-Da-d])[\.\)]', q_content))
            
            if not opt_matches:
                continue
                
            q_text = q_content[:opt_matches[0].start()].strip()
            options = []
            correct_option = None
            explanation = "No explanation available."
            
            for j in range(len(opt_matches)):
                opt_start = opt_matches[j].end()
                opt_end = opt_matches[j+1].start() if j + 1 < len(opt_matches) else len(q_content)
                letter = (opt_matches[j].group(1)).lower()
                opt_text = q_content[opt_start:opt_end].strip()
                
                if 'NOTE:' in opt_text:
                    parts = opt_text.split('NOTE:', 1)
                    opt_text = parts[0].strip()
                    explanation = explanation + '\nNOTE: ' + parts[1].strip() if explanation != "No explanation available." else 'NOTE: ' + parts[1].strip()
                    
                opt_text = re.sub(r'\n*\s*(?:(?:WEEK|MOCK EXAM)\s*\d+)?\s*={3,}.*', '', opt_text, flags=re.IGNORECASE|re.DOTALL).strip()
                opt_text = re.sub(r'END OF ANSWER KEY', '', opt_text).strip()
                
                if j == len(opt_matches) - 1:
                    parts = opt_text.split('\n', 1)
                    opt_text = parts[0].strip()
                    if len(parts) > 1:
                        explanation = parts[1].strip()
                else:
                    opt_text = opt_text.replace('\n', ' ').strip()
                
                options.append({
                    "id": letter,
                    "text": opt_text,
                    "is_correct": False
                })
                
            a_content = a_dict.get(q_num, "")
            if a_content:
                m = re.match(r'^([A-Da-d])[\.\)]\s*(.*?)(?=\n|$)', a_content)
                if m:
                    correct_option = m.group(1).lower()
                    explanation = a_content[m.end():].strip()
            
            if len(options) == 4 and correct_option:
                for opt in options:
                    if opt["id"] == correct_option:
                        opt["is_correct"] = True
                
                results.append({
                    "id": str(global_id),
                    "text": q_text,
                    "options": options,
                    "correct_option": correct_option,
                    "explanation": explanation
                })
                global_id += 1
                
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(results, f, indent=2)
    print(f"Extracted {len(results)} questions to {output_path}")

parse_practice_file('Retail Marketing Strategy/1.Assignment Week 1-6.txt', 'mcq-app/src/data/assignment.json')
parse_practice_file('Retail Marketing Strategy/2.practice-questions.txt', 'mcq-app/src/data/practice.json')
parse_practice_file('Retail Marketing Strategy/3.mock-exam1-5.txt', 'mcq-app/src/data/mock.json')
