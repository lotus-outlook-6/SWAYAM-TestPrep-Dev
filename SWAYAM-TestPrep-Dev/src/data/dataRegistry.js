import rms_assign from './rms_assignment.json';
import rms_nptel from './rms_nptel.json';
import rms_prac from './rms_practice.json';
import rms_mock from './rms_mock.json';

import sh_assign from './sh_assignment.json';
import sh_nptel from './sh_nptel.json';
import sh_prac from './sh_practice.json';
import sh_mock from './sh_mock.json';

import msd_chatgpt from './msd_chatgpt.json';
import msd_claude from './msd_claude.json';

export const subjects = {
  rms: {
    id: 'rms',
    name: 'Retail Marketing Strategies',
    icon: 'storefront',
    category: 'NPTEL Subjects',
    data: {
      assignment: rms_assign,
      nptel: rms_nptel,
      practice: rms_prac,
      mock: rms_mock
    },
    modes: [
      { id: 'assignment', label: 'Assignment', icon: 'assignment' },
      { id: 'nptel', label: 'NPTEL Assignments (old)', icon: 'history_edu' },
      { id: 'practice', label: 'Practice Questions', icon: 'checklist' },
      { id: 'mock', label: 'Mock Exam', icon: 'timer' }
    ],
    pdfs: [
      { id: 'assignment', name: 'Assignment Week 1-6.pdf', path: '/pdfs/rms_assignment.pdf', size: '851 KB' },
      { id: 'practice', name: 'Practice Questions.pdf', path: '/pdfs/rms_practice.pdf', size: '964 KB' },
      { id: 'mock', name: 'Mock Exam.pdf', path: '/pdfs/rms_mock.pdf', size: '259 KB' },
      { id: 'micro_notes', name: 'Micro Notes Week 1-8.pdf', path: '/pdfs/rms_micro_notes.pdf', size: '949 KB' },
      { id: 'notes', name: 'Full Notes Week 1-8.pdf', path: '/pdfs/rms_notes.pdf', size: '40.7 MB' }
    ]
  },
  sh: {
    id: 'sh',
    name: 'Sustainable Happiness',
    icon: 'sentiment_satisfied',
    category: 'NPTEL Subjects',
    data: {
      assignment: sh_assign,
      nptel: sh_nptel,
      practice: sh_prac,
      mock: sh_mock
    },
    modes: [
      { id: 'assignment', label: 'Assignment', icon: 'assignment' },
      { id: 'nptel', label: 'NPTEL Assignments (old)', icon: 'history_edu' },
      { id: 'practice', label: 'Practice Questions', icon: 'checklist' },
      { id: 'mock', label: 'Mock Exam', icon: 'timer' }
    ],
    pdfs: [
      { id: 'assignment', name: 'Assignment Week 1-6.pdf', path: '/pdfs/sh_assignment.pdf', size: '1.5 MB' },
      { id: 'practice', name: 'Practice Questions.pdf', path: '/pdfs/sh_practice.pdf', size: '1 MB' },
      { id: 'mock', name: 'Mock Exam.pdf', path: '/pdfs/sh_mock.pdf', size: '270 KB' },
      { id: 'micro_notes', name: 'Micro Notes Week 1-8.pdf', path: '/pdfs/sh_micro_notes.pdf', size: '608 KB' },
      { id: 'notes', name: 'Full Notes Week 1-8.pdf', path: 'https://ig.me/m/lotus_proton_6', size: '170.2 MB', isExternal: true }
    ]
  },
  msd: {
    id: 'msd',
    name: 'Mixed Signal Design',
    icon: 'memory',
    category: 'ECE 7th Semester',
    data: {
      chatgpt: msd_chatgpt,
      claude: msd_claude
    },
    modes: [
      { id: 'chatgpt', label: 'ChatGPT MCQs', icon: 'smart_toy' },
      { id: 'claude', label: 'Claude MCQs', icon: 'psychology' }
    ],
    pdfs: [
      { id: 'assignment_doc', name: 'Unit-I Assignment.docx', path: '/pdfs/Unit-I Assignment.docx', size: '14.4 KB', isDoc: true },
      { id: 'assignment_pdf', name: 'Unit-I Assignment.pdf', path: '/pdfs/Unit-I Assignment.pdf', size: 'Unknown' },
      { id: 'unit1_pdf', name: 'Unit-I Switched capacitor.pdf', path: '/pdfs/Unit-I Switched capacitor.pdf', size: '1.5 MB' }
    ]
  }
};

export const getSubject = (id) => subjects[id] || subjects['rms'];
