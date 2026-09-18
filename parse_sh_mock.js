const fs = require('fs');

const text = fs.readFileSync('/Users/kunalrabidas/Documents/Antigravity/NPTEL MCQ/Sustainable Happiness/3.mock-exam1-5.txt', 'utf8');
const lines = text.split('\n');

const questions = [];
let currentMock = '';
let currentQuestion = null;
let globalId = 1;

for (let line of lines) {
  line = line.trim();
  if (!line) continue;

  if (line.startsWith('=== Mock Exam')) {
    currentMock = line.replace(/===/g, '').trim().toUpperCase();
    continue;
  }

  const qMatch = line.match(/^Q(\d+)\.(.*)/);
  if (qMatch) {
    if (currentQuestion) {
      questions.push(currentQuestion);
    }
    currentQuestion = {
      id: String(globalId++),
      display_id: qMatch[1],
      tag: currentMock,
      text: qMatch[2].trim(),
      options: [],
      correct_option: '',
      explanation: 'No explanation available.'
    };
    continue;
  }

  const optMatch = line.match(/^([A-Z])\)\s*(.*)/);
  if (optMatch && currentQuestion) {
    let optText = optMatch[2].trim();
    let isCorrect = false;
    
    if (optText.includes('>>> CORRECT ANSWER <')) {
      isCorrect = true;
      optText = optText.replace('>>> CORRECT ANSWER <', '').trim();
    }
    
    currentQuestion.options.push({
      id: optMatch[1].toLowerCase(),
      text: optText,
      is_correct: isCorrect
    });
    
    if (isCorrect) {
      currentQuestion.correct_option = optMatch[1].toLowerCase();
    }
  }
}

if (currentQuestion) {
  questions.push(currentQuestion);
}

fs.writeFileSync('/Users/kunalrabidas/Documents/Antigravity/NPTEL MCQ/SWAYAM-TestPrep-Dev/src/data/sh_mock.json', JSON.stringify(questions, null, 2));
console.log('Parsed ' + questions.length + ' questions.');
