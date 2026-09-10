---
name: Cognitive Focus
colors:
  surface: '#f8f9ff'
  surface-dim: '#ccdbf3'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d5e3fc'
  on-surface: '#0d1c2e'
  on-surface-variant: '#464555'
  inverse-surface: '#233144'
  inverse-on-surface: '#eaf1ff'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#006c4a'
  on-secondary: '#ffffff'
  secondary-container: '#82f5c1'
  on-secondary-container: '#00714e'
  tertiary: '#950029'
  on-tertiary: '#ffffff'
  tertiary-container: '#c20038'
  on-tertiary-container: '#ffd0d2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#85f8c4'
  secondary-fixed-dim: '#68dba9'
  on-secondary-fixed: '#002114'
  on-secondary-fixed-variant: '#005137'
  tertiary-fixed: '#ffdada'
  tertiary-fixed-dim: '#ffb3b6'
  on-tertiary-fixed: '#40000c'
  on-tertiary-fixed-variant: '#920028'
  background: '#f8f9ff'
  on-background: '#0d1c2e'
  surface-variant: '#d5e3fc'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  display-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  question-stem:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '500'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
  tabular-nums:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  space-2: 0.125rem
  space-4: 0.25rem
  space-8: 0.5rem
  space-12: 0.75rem
  space-16: 1rem
  space-20: 1.25rem
  space-24: 1.5rem
  space-32: 2rem
  margin-mobile: 1rem
  margin-tablet: 1.5rem
  gutter-mobile: 0.75rem
  bottom-nav-height: 4rem
  touch-target-min: 3rem
---

## Brand & Style

This design system is engineered for high-retention learning, structured assessment, and friction-free mobile test preparation. It targets ambitious students and professionals mastering rigorous certifications or academic exams.

The visual direction merges **Modern Utilitarianism** with **Subtle Tactility**:
- **Clarity over ornament:** Screens prioritize dense yet readable question stems, mathematical formulas, and contextual answer rationales without visual noise.
- **Empowering and deliberate:** State changes—especially post-submission evaluations—provide instant, definitive feedback using decisive color coding to reinforce memory retention.
- **Android-first ergonomics:** Designed for thumb-driven single-handed mastery, utilizing persistent bottom sheets, docked action bars, and tactile elevation tiers that mimic structured physical paper decks and revision cards.

## Colors

The palette balances clinical focus with high-contrast diagnostic feedback:

- **Primary (`#4F46E5` - Deep Indigo):** Used for primary focus anchors, active progress trackers, timer indicators, and primary call-to-action buttons.
- **Secondary (`#059669` - Emerald):** Reserved strictly for correct answers, score improvements, mastery badges, and completed modules. Achieves WCAG AAA contrast against warm surface backdrops.
- **Tertiary (`#E11D48` - Rose Red):** Used exclusively for incorrect evaluations, review alerts, flagged errors, and critical test timers under 60 seconds.
- **Neutral (`#475569` - Slate):** Anchors instructional copy, inactive controls, question stem outlines, and metadata tags.

### Surface System
- **App Background:** `#FBFBF9` (Warm Alabaster). Reduces eye fatigue during prolonged late-night study sessions compared to harsh pure white.
- **Card Surface:** `#FFFFFF` (Pure White). Elevates question modules, flashcards, and modal sheets off the canvas.
- **Surface Variant:** `#F3F4F1` (Subtle Warm Grey). Applied to unselected answer choice containers, code snippets, and inactive progress bars.

## Typography

Typography establishes an unambiguous distinction between executive navigation (Plus Jakarta Sans) and high-density test comprehension (Inter):

- **Headlines & Scores (Plus Jakarta Sans):** Geometric curves add human warmth to performance dashboards, module titles, and diagnostic metrics.
- **Reading Stems & Options (Inter):** High x-height, open apertures, and disambiguated letterforms ensure flawless readability during timed question sprints.
- **Tabular Figures:** Timers, question counters (e.g., `14/50`), and score percentages strictly enforce `font-feature-settings: "tnum"` to eliminate horizontal jitter during real-time updates.

## Layout & Spacing

This system utilizes an 8-point base grid (subdivided to 4px for compact test metadata badges) and follows a single-column mobile-first flow:

- **Viewport Geometry:** Mobile layouts adhere to a 16px screen margin with full-bleed touch strips. On tablets (600dp+), question cards maintain a maximum width of 640px, centered horizontally to preserve optimal line lengths (50–70 characters per line).
- **Thumb Zone Priority:** Critical interactive triggers (Option selection, Submit Answer, Next Question) live within the bottom 35% of the viewport. The top bar is strictly observational (Progress bar, Exit prompt, Pausable timer).
- **Vertical Rhythm:** Question containers use 16px internal padding with a 12px vertical gap between sequential multiple-choice cards.

## Elevation & Depth

Visual hierarchy is communicated through tactile surface tiers and tinted ambient shadows that give components tangible presence without clutter:

- **Level 0 (Flat Surface):** `#FBFBF9`. Canvas background for test feeds and subject trees.
- **Level 1 (Card Rest):** Background `#FFFFFF`, border `1px solid #E2E8F0`, shadow `0 1px 3px rgba(15, 23, 42, 0.05)`. Used for questions, modules, and flashcard stacks.
- **Level 2 (Interactive Pressable):** Adds a 2px bottom lip: `box-shadow: 0 2px 0 #CBD5E1, 0 4px 6px -1px rgba(15, 23, 42, 0.06)`. Gives buttons and option tiles a subtle physical click feel.
- **Level 3 (Modal Sheet / Bottom Drawer):** Background `#FFFFFF`, shadow `0 -4px 20px rgba(15, 23, 42, 0.12)`. Rises smoothly to reveal answer rationales, formula sheets, and scratchpads.
- **State Tinted Shadows:**
  - *Correct Answer Card:* `0 0 0 1.5px #059669, 0 4px 12px rgba(5, 150, 105, 0.15)`
  - *Incorrect Answer Card:* `0 0 0 1.5px #E11D48, 0 4px 12px rgba(225, 29, 72, 0.15)`

## Shapes

The design system uses Level 2 roundedness (`0.5rem` base, up to `1rem` on cards) to balance professional structure with modern tactile softness:

- **Buttons & Answer Choices:** `0.75rem` (12px) border radius. Balances structural stacking with approachable touch targets.
- **Question Cards & Bottom Sheets:** `1rem` (16px) border radius. Bottom sheets feature rounded top-left and top-right corners with an internal 32x4px centered grab bar (`border-radius: 9999px`).
- **Pills, Badges & Checkboxes:** Category chips and progress tags use pill geometry (`9999px`). Option selectors (A, B, C, D badges) use a rounded square with `8px` corner radius.

## Components

### Quiz Choice Selectors (Multiple Choice)
- **Resting State:** White container, 1px border `#E2E8F0`, 12px padding. Features a neutral lead badge (e.g., "A", "B") in `#F1F5F9` with slate text.
- **Selected State:** Border `#4F46E5`, background tint `#EEF2FF`. Lead badge turns solid Indigo with white text.
- **Correct State:** Border `#059669`, surface `#ECFDF5`, lead badge `#059669` with checkmark icon. Displays an emerald micro-badge labeled "Correct".
- **Incorrect State:** Border `#E11D48`, surface `#FFF1F2`, lead badge `#E11D48` with cross icon. Shakes gently on reveal (200ms horizontal translation).

### Evaluation Drawer (Bottom Sheet)
- Floats up from the bottom boundary upon submission.
- Contains a categorical header: "Correct Analysis" in emerald or "Correction & Insight" in rose red.
- Highlights the definitive rationale in standard body typography, accompanied by reference citations, textbook chapter tags, and an immediate "Flag for Review" quick action.

### Primary & Action Buttons
- **Height:** Fixed 48px to accommodate Android thumb reach.
- **Default Action:** Solid `#4F46E5`, white bold label, Level 2 elevation with tactile bottom edge.
- **Pressed State:** Scales down subtly (`scale(0.98)`), shadow compresses to 0px for instantaneous mechanical feedback.

### Bottom Navigation Bar
- Grounded at `bottom: 0`, 64px height, `#FFFFFF` with a 1px top border `#E2E8F0`.
- 4 primary destinations: **Study**, **Practice**, **Analytics**, **Profile**.
- Active destination features an Indigo glyph paired with a 4px dot indicator underneath; inactive items are rendered in muted Slate (`#94A3B8`).

### Progress Header & Timers
- Sticky 56px top bar with an integrated 4px linear indeterminate/determinate bar directly at its lower border.
- Floating timer capsule using tabular figures, pulsing Rose Red when time remaining enters the final 10% threshold.