# MediSense AI - Design Guidelines

## Design Approach
**Reference-Based Medical Application Design** - Drawing inspiration from modern healthcare platforms (Zocdoc, Oscar Health) with emphasis on trust, professionalism, and clarity. This is a utility-focused application where information hierarchy and usability are paramount.

## Core Design Principles
1. **Medical Trust**: Professional, clean interface that inspires confidence
2. **Information Clarity**: Clear hierarchy for complex medical data
3. **Calm Interface**: Reduced visual noise for focus on health information
4. **Progressive Disclosure**: Reveal complexity gradually as needed

## Visual Foundation

### Typography System
- **Primary Font**: Inter (Google Fonts) - Clean, highly readable sans-serif
- **Headings**: Font weights 600-700, sizes 2xl to 4xl
- **Body Text**: Font weight 400-500, sizes sm to base
- **Medical Data**: Font weight 500-600, monospace for numerical values
- **Hierarchy**: Clear distinction between section headers (text-2xl), subsections (text-xl), and body content (text-base)

### Layout & Spacing
**Tailwind Spacing Units**: Use 4, 6, 8, 12, 16, 24 for consistent rhythm
- **Page Padding**: px-4 md:px-6 lg:px-8 (responsive)
- **Section Spacing**: py-8 md:py-12 lg:py-16 between major sections
- **Card Padding**: p-6 md:p-8 for content cards
- **Component Gaps**: gap-4 for lists, gap-6 for card grids, gap-8 for major sections
- **Max Width**: max-w-7xl for main content containers, max-w-2xl for forms

### Color Strategy (Based on Screenshot)
**Primary Blue Theme** with medical-grade professionalism:
- **Primary Blue**: Rich blue (#2563eb range) for buttons, links, active states
- **Blue Gradients**: from-blue-600 to-blue-800 for headers and key CTAs
- **Background**: Soft blue-gray gradient (from-slate-900 via-blue-900 to-slate-900)
- **Cards**: Semi-transparent with backdrop-blur (bg-white/5 backdrop-blur-lg)
- **Text on Dark**: text-white for primary, text-slate-300 for secondary
- **Accents**: 
  - Success/Safe: Emerald green for healthy values
  - Warning: Amber for medium risk
  - Danger: Red for critical alerts
  - Info: Sky blue for informational elements

### Component Library

**Navigation Bar**
- Fixed top bar with glass morphism (bg-slate-900/80 backdrop-blur-xl)
- Height: h-16
- Logo left, menu items center/right, user profile far right
- Mobile: Hamburger menu with slide-in drawer
- Border: border-b border-white/10

**Card System**
- **Standard Card**: rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-6
- **Hover State**: hover:bg-white/10 transition-all duration-300
- **Shadow**: shadow-xl on hover
- **Nested Cards**: Use bg-white/10 for cards within cards

**Button Hierarchy**
- **Primary CTA**: Solid blue gradient (bg-gradient-to-r from-blue-600 to-blue-700) with white text, rounded-xl px-6 py-3, shadow-lg
- **Secondary**: Outlined (border-2 border-blue-500 text-blue-400) same sizing
- **Tertiary**: Text only (text-blue-400 hover:text-blue-300)
- **All Buttons**: Font weight 500-600, smooth transitions on hover

**Form Elements**
- **Input Fields**: bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-400
- **Focus State**: ring-2 ring-blue-500 border-blue-500
- **Labels**: text-sm font-medium text-slate-300 mb-2
- **Dropdowns**: Same styling as inputs with chevron icon
- **Checkboxes**: Custom styled with blue accent on checked

**Data Display Components**
- **Health Score**: Large circular progress chart (200x200px) with gradient stroke, percentage in center (text-4xl font-bold)
- **Value Cards**: Grid layout with label, value, unit, confidence indicator
- **Confidence Badges**: 
  - High: bg-emerald-500/20 text-emerald-400
  - Medium: bg-amber-500/20 text-amber-400  
  - Low: bg-red-500/20 text-red-400
- **Medical Categories**: Grouped in expandable sections with icons

**Chat Interface**
- **Message Bubbles**: 
  - User: ml-auto max-w-[80%] bg-blue-600 rounded-2xl rounded-tr-sm p-4
  - AI: mr-auto max-w-[80%] bg-white/10 rounded-2xl rounded-tl-sm p-4
- **Input Area**: Fixed bottom with glass effect, border-t border-white/10
- **Timestamps**: text-xs text-slate-400 below messages

**Floating Chatbot**
- Position: fixed bottom-6 right-6
- Button: w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 shadow-2xl
- Modal: Slides up from bottom on mobile, positioned overlay on desktop

**Upload Zone**
- Dashed border (border-2 border-dashed border-blue-400/50) when empty
- Solid border (border-blue-500) on drag hover
- Size: min-h-64 on desktop, min-h-48 on mobile
- Icon: Large cloud upload icon (w-16 h-16 text-blue-400)

**Progress Indicators**
- **Stepper**: Horizontal timeline with numbered circles, connected lines
- **Active Step**: bg-blue-600 text-white
- **Completed**: bg-emerald-600 with checkmark
- **Upcoming**: bg-white/10 text-slate-400

**Alert Banners**
- Info: bg-blue-500/20 border-l-4 border-blue-500
- Success: bg-emerald-500/20 border-l-4 border-emerald-500
- Warning: bg-amber-500/20 border-l-4 border-amber-500
- Error: bg-red-500/20 border-l-4 border-red-500
- Padding: p-4, rounded-lg, icon left

### Page-Specific Layouts

**Upload Page**
- Centered layout max-w-4xl
- Three-step wizard with large step indicators at top
- Upload zone prominent in step 1
- Extracted data in organized grid (2-3 columns on desktop)
- Lifestyle questionnaire in single column form
- Action buttons sticky at bottom

**Triage Page**
- Full-height chat interface
- Welcome card at top with health summary
- Scrollable message area flex-1
- Input bar fixed at bottom
- Sidebar (desktop only) with quick health stats

**History Page**
- Two-column layout on desktop (report list left, details right)
- Card grid on mobile (stacked)
- Latest health score featured prominently at top
- Report cards with hover lift effect
- Quick action buttons on each card

**Manual Entry Page**
- Form-based layout max-w-2xl centered
- Grouped sections with clear headers
- Two-column grid for related fields
- Visual field validation (green checkmark, red x)

### Icons
Use **Heroicons** (outline for most, solid for emphasis)
- Medical: heart, beaker, clipboard
- Actions: upload-cloud, chart-bar, chat-bubble
- Status: check-circle, exclamation-triangle, information-circle
- Navigation: home, document-text, clock

### Images
**No Hero Images** - This is a clinical application focused on functionality
- **Profile Avatars**: User photos in navigation (via Clerk)
- **Empty States**: Illustration-style SVGs for empty history/no data states
- **Medical Icons**: Category-specific medical icons throughout

### Animations
**Minimal and Purposeful**:
- Page transitions: Fade in (200ms)
- Card hover: Subtle lift with shadow (300ms ease-out)
- Button press: Scale down slightly (150ms)
- Loading: Smooth spinner or skeleton screens
- **NO** scroll animations, parallax, or excessive motion

### Responsive Breakpoints
- Mobile: < 768px (single column, full-width cards)
- Tablet: 768px - 1024px (two-column grids)
- Desktop: > 1024px (multi-column layouts, sidebars)
- Max container: 1280px (7xl)

### Accessibility
- Minimum contrast ratio: 4.5:1 for body text, 3:1 for large text
- Focus rings: ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-900
- ARIA labels on all interactive elements
- Keyboard navigation throughout
- Screen reader friendly medical data presentation