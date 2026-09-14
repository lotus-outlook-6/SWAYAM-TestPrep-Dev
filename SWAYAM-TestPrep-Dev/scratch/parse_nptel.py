import json
import re

def parse_file(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    sections = content.split("=================================================================\nANSWER KEY\n=================================================================")
    questions_part = sections[0]
    answers_part = sections[1] if len(sections) > 1 else ""

    # Parse answers
    answers = {}
    for line in answers_part.split('\n'):
        line = line.strip()
        if not line or line.startswith('WEEK'): continue
        # Matches formats like "1-a   2-b   3-b"
        pairs = re.findall(r'(\d+)-([a-d])', line)
        for q_num, ans in pairs:
            answers[int(q_num)] = ans

    questions = []
    current_q = None
    
    lines = questions_part.split('\n')
    for line in lines:
        line = line.strip()
        if not line or line.startswith('WEEK') or line.startswith('===='):
            continue
            
        # Match question start e.g. "1. Question text"
        q_match = re.match(r'^(\d+)\.\s+(.*)', line)
        if q_match:
            if current_q:
                questions.append(current_q)
            current_q = {
                'id': int(q_match.group(1)),
                'question': q_match.group(2),
                'options': {}
            }
        elif current_q:
            # Match options e.g. "a. option text"
            opt_match = re.match(r'^([a-d])\.\s+(.*)', line)
            if opt_match:
                current_q['options'][opt_match.group(1)] = opt_match.group(2)
            else:
                # Continuation of question or option
                # If we haven't seen any options yet, it's question continuation
                if not current_q['options']:
                    if re.match(r'^S\d+:', line):
                        current_q['question'] += '\n' + line
                    else:
                        current_q['question'] += ' ' + line
                else:
                    # It's a continuation of the last added option
                    last_opt = list(current_q['options'].keys())[-1]
                    current_q['options'][last_opt] += ' ' + line

    if current_q:
        questions.append(current_q)

    # Format into final JSON structure
    output = []
    for q in questions:
        q_id = q['id']
        ans_key = answers.get(q_id, 'a') # default to 'a' if not found
        
        raw_options = q['options']
        formatted_options = []
        for opt_id in ['a', 'b', 'c', 'd']:
            if opt_id in raw_options:
                formatted_options.append({
                    "id": opt_id,
                    "text": raw_options[opt_id],
                    "is_correct": (ans_key == opt_id)
                })
        
        formatted_q = {
            "id": str(q_id),
            "text": q['question'],
            "options": formatted_options
        }
        
        output.append(formatted_q)
        
    return output

rms_data = parse_file('/Users/kunalrabidas/Documents/Antigravity/NPTEL MCQ/Retail Marketing Strategy/NPTEL Assignment_Week_1-8.txt')
sh_data = parse_file('/Users/kunalrabidas/Documents/Antigravity/NPTEL MCQ/Sustainable Happiness/NPTEL Assignment_Week_1-8.txt')

with open('src/data/rms_nptel.json', 'w', encoding='utf-8') as f:
    json.dump(rms_data, f, indent=2)

with open('src/data/sh_nptel.json', 'w', encoding='utf-8') as f:
    json.dump(sh_data, f, indent=2)

print(f"Generated {len(rms_data)} RMS questions and {len(sh_data)} SH questions.")
