import rms_assign from './rms_assignment.json';
import rms_nptel from './rms_nptel.json';
import rms_prac from './rms_practice.json';
import rms_mock from './rms_mock.json';

import sh_assign from './sh_assignment.json';
import sh_nptel from './sh_nptel.json';
import sh_prac from './sh_practice.json';
import sh_mock from './sh_mock.json';

export const subjects = {
  rms: {
    id: 'rms',
    name: 'Retail Marketing Strategies',
    icon: 'storefront',
    data: {
      assignment: rms_assign,
      nptel: rms_nptel,
      practice: rms_prac,
      mock: rms_mock
    },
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
    data: {
      assignment: sh_assign,
      nptel: sh_nptel,
      practice: sh_prac,
      mock: sh_mock
    },
    pdfs: [
      { id: 'assignment', name: 'Assignment Week 1-6.pdf', path: '/pdfs/sh_assignment.pdf', size: '1.5 MB' },
      { id: 'practice', name: 'Practice Questions.pdf', path: '/pdfs/sh_practice.pdf', size: '1 MB' },
      { id: 'mock', name: 'Mock Exam.pdf', path: '/pdfs/sh_mock.pdf', size: '270 KB' },
      { id: 'micro_notes', name: 'Micro Notes Week 1-8.pdf', path: '/pdfs/sh_micro_notes.pdf', size: '608 KB' },
      { id: 'notes', name: 'Full Notes Week 1-8.pdf', path: 'https://ig.me/m/lotus_proton_6', size: '170.2 MB', isExternal: true }
    ]
  }
};

export const getSubject = (id) => subjects[id] || subjects['rms'];
