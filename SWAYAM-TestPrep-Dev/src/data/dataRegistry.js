import rms_assign from './rms_assignment.json';
import rms_prac from './rms_practice.json';
import rms_mock from './rms_mock.json';

import sh_assign from './sh_assignment.json';
import sh_prac from './sh_practice.json';
import sh_mock from './sh_mock.json';

export const subjects = {
  rms: {
    id: 'rms',
    name: 'Retail Marketing Strategies',
    icon: 'storefront',
    data: {
      assignment: rms_assign,
      practice: rms_prac,
      mock: rms_mock
    },
    pdfs: [
      { id: 'assignment', name: 'Assignment Week 1-6.pdf', path: '/pdfs/rms_assignment.pdf', size: '850 KB' },
      { id: 'practice', name: 'Practice Questions.pdf', path: '/pdfs/rms_practice.pdf', size: '960 KB' },
      { id: 'mock', name: 'Mock Exam.pdf', path: '/pdfs/rms_mock.pdf', size: '260 KB' },
      { id: 'notes', name: 'Full Notes Week 1-8.pdf', path: '/pdfs/rms_notes.pdf', size: '40 MB' }
    ]
  },
  sh: {
    id: 'sh',
    name: 'Sustainable Happiness',
    icon: 'sentiment_satisfied',
    data: {
      assignment: sh_assign,
      practice: sh_prac,
      mock: sh_mock
    },
    pdfs: [
      { id: 'assignment', name: 'Assignment Week 1-6.pdf', path: '/pdfs/sh_assignment.pdf', size: '1.2 MB' },
      { id: 'practice', name: 'Practice Questions.pdf', path: '/pdfs/sh_practice.pdf', size: '1.4 MB' },
      { id: 'mock', name: 'Mock Exam.pdf', path: '/pdfs/sh_mock.pdf', size: '400 KB' },
      { id: 'notes', name: 'Full Notes Week 1-8.pdf', path: '/pdfs/sh_notes.pdf', size: '50 MB' }
    ]
  }
};

export const getSubject = (id) => subjects[id] || subjects['rms'];
