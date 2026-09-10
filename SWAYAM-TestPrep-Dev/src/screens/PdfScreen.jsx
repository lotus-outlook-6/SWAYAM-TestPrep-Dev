import React from 'react';

export default function PdfScreen() {
  return (
    <main className="flex flex-col relative w-full pt-16 pb-20 bg-surface min-h-screen">
      <div className="flex flex-col w-full">
        <div className="px-space-16 py-space-16 flex flex-col gap-space-16">
          <div className="flex flex-col gap-space-12">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Available PDF Documents</h3>
              <span className="font-label-sm text-label-sm text-secondary bg-secondary-fixed/30 px-space-8 py-0.5 rounded-full font-medium">3 Files Ready</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Download your study materials, assignments, and mock sets for offline review.</p>
            
              <div className="flex flex-col gap-space-12 pt-space-4">
              {/* Card 1 */}
              <div className="bg-surface-container-lowest p-space-16 rounded-2xl shadow-sm border border-outline-variant/30 flex items-center justify-between gap-space-12 active:scale-98 transition-transform">
                <div className="flex items-center gap-space-12 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[24px]">picture_as_pdf</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-lg text-label-lg text-on-surface truncate font-semibold">Assignment Week 1-6.pdf</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-space-4">
                      <span className="font-tabular-nums text-tabular-nums">850 KB</span>
                    </span>
                  </div>
                </div>
                <a href="/pdfs/assignment.pdf" download="Assignment Week 1-6.pdf" aria-label="Download Assignment.pdf" className="h-10 px-space-16 rounded-xl bg-primary text-on-primary flex items-center gap-space-4 font-label-lg text-label-lg shadow-sm shrink-0 active:scale-95 transition-transform">
                  <span className="material-symbols-outlined text-[18px]">download</span>
                  <span className="">Download</span>
                </a>
              </div>

              {/* Card 2 */}
              <div className="bg-surface-container-lowest p-space-16 rounded-2xl shadow-sm border border-outline-variant/30 flex items-center justify-between gap-space-12 active:scale-98 transition-transform">
                <div className="flex items-center gap-space-12 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[24px]">picture_as_pdf</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-lg text-label-lg text-on-surface truncate font-semibold">Practice Questions.pdf</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-space-4">
                      <span className="font-tabular-nums text-tabular-nums">960 KB</span>
                    </span>
                  </div>
                </div>
                <a href="/pdfs/practice.pdf" download="Practice Questions.pdf" aria-label="Download Practice Questions.pdf" className="h-10 px-space-16 rounded-xl bg-primary text-on-primary flex items-center gap-space-4 font-label-lg text-label-lg shadow-sm shrink-0 active:scale-95 transition-transform">
                  <span className="material-symbols-outlined text-[18px]">download</span>
                  <span className="">Download</span>
                </a>
              </div>

              {/* Card 3 */}
              <div className="bg-surface-container-lowest p-space-16 rounded-2xl shadow-sm border border-outline-variant/30 flex items-center justify-between gap-space-12 active:scale-98 transition-transform">
                <div className="flex items-center gap-space-12 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[24px]">picture_as_pdf</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-lg text-label-lg text-on-surface truncate font-semibold">Mock Exam.pdf</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-space-4">
                      <span className="font-tabular-nums text-tabular-nums">260 KB</span>
                    </span>
                  </div>
                </div>
                <a href="/pdfs/mock.pdf" download="Mock Exam.pdf" aria-label="Download Mock Exam.pdf" className="h-10 px-space-16 rounded-xl bg-primary text-on-primary flex items-center gap-space-4 font-label-lg text-label-lg shadow-sm shrink-0 active:scale-95 transition-transform">
                  <span className="material-symbols-outlined text-[18px]">download</span>
                  <span className="">Download</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
