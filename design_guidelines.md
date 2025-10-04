# 스마트 구독 매니저 - Design Guidelines

## Design Approach

**Landing Page**: Reference-based approach inspired by modern fintech services (Truebill, Emma, Mint) with a youthful, approachable twist for 사회초년생 audience. Focus on building trust while maintaining energy and optimism.

**Admin Dashboard**: Clean, functional Material Design-inspired interface prioritizing data clarity and efficiency.

---

## Core Design Elements

### A. Color Palette

**Landing Page - Light Mode:**
- Primary: 267 85% 58% (vibrant purple - trustworthy yet energetic)
- Secondary: 220 15% 25% (dark slate for text)
- Accent: 142 76% 45% (green for savings/success messaging)
- Background: 0 0% 98% (soft off-white)
- Surface: 0 0% 100% (pure white for cards)

**Admin Dashboard - Dark Mode:**
- Background: 222 47% 11% (deep navy-blue)
- Surface: 217 33% 17% (elevated cards)
- Primary: 267 85% 65% (purple adjusted for dark)
- Text: 0 0% 95% (high contrast white)
- Border: 217 20% 25% (subtle dividers)

### B. Typography

**Fonts (via Google Fonts CDN):**
- Primary: 'Pretendard' or 'Inter' - clean, modern Korean/English support
- Headings: 'Pretendard Variable' - Bold (700-800)
- Body: 'Pretendard' - Regular (400), Medium (500)

**Scale:**
- Hero Headline: text-5xl md:text-6xl lg:text-7xl font-bold
- Section Headers: text-3xl md:text-4xl font-bold
- Feature Titles: text-xl md:text-2xl font-semibold
- Body: text-base md:text-lg
- Small/Meta: text-sm

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Container padding: px-4 md:px-8 lg:px-12
- Section spacing: py-16 md:py-24 lg:py-32
- Component gaps: gap-4, gap-6, gap-8
- Card padding: p-6 md:p-8

**Container Widths:**
- Full sections: w-full with max-w-7xl mx-auto
- Content sections: max-w-6xl mx-auto
- Form containers: max-w-2xl mx-auto

---

## Landing Page Components

### Hero Section (vh-screen)
- **Layout**: Two-column split on desktop (grid lg:grid-cols-2), stacked on mobile
- **Left Column**: Headline + subheadline + primary CTA + trust indicator ("10,000+ 사회초년생이 사용 중")
- **Right Column**: Large hero illustration/image showing dashboard preview or happy young professional
- **Background**: Subtle gradient from primary-50 to white
- **CTA Button**: Large (py-4 px-8), primary color, shadow-lg

### Value Proposition Section
- **Layout**: 2x2 grid (grid-cols-1 md:grid-cols-2 gap-8)
- **Cards**: Each benefit with icon (64x64), bold title, description
- **Icons**: Use Heroicons (outline style) - ChartBarIcon, BellIcon, CursorArrowRaysIcon, ShieldCheckIcon
- **Card Style**: White background, rounded-2xl, p-8, hover:shadow-xl transition

### 구독 관리 신청 Form Section
- **Container**: max-w-2xl, centered, bg-white rounded-3xl p-8 md:p-12
- **Layout**: Single column form with clear visual hierarchy
- **Inputs**: 
  - Text fields: Rounded-lg, border-2, focus:ring-4 focus:ring-primary/20
  - Checkboxes: Large custom checkboxes (w-6 h-6) with labels in grid-cols-2
  - Grouped logically with labels in font-medium
- **Submit Button**: Full width, py-4, primary color, hover:scale-105 transition

### Social Proof / How It Works
- **Layout**: 3-column grid (grid-cols-1 md:grid-cols-3)
- **Style**: Timeline/step-based with numbers (1, 2, 3) in large circles
- **Visual**: Connect steps with subtle dashed lines on desktop

### 광고주 모집 Section (Footer Area)
- **Background**: bg-slate-50 border-t-2 border-slate-200
- **Layout**: Two-column (lg:grid-cols-2) - Left: CTA messaging, Right: Form
- **Form Style**: Compact, inline labels, smaller inputs than main form
- **Color**: Use secondary colors to differentiate from main signup

### Footer
- **Content**: Copyright, 서비스 문의 이메일, 소셜 미디어 아이콘
- **Style**: bg-slate-900 text-white py-12

---

## Admin Dashboard Components

### Login Page
- **Layout**: Centered card (max-w-md) on dark background
- **Style**: Minimal, single card with logo, two inputs, submit button
- **Background**: Full gradient dark background

### Dashboard Layout
- **Sidebar**: Fixed left sidebar (w-64) with navigation links
- **Main Content**: Flex-1 with top header bar and content area
- **Header**: Shows "관리자 대시보드", logout button, user indicator

### Data Tables
- **Style**: Full-width responsive tables with hover states
- **Headers**: Sticky top, bg-surface-light, font-semibold
- **Rows**: Alternating subtle bg colors (bg-surface vs bg-transparent)
- **Cells**: py-4 px-6, border-b border-slate-700
- **Actions**: Icon buttons (Heroicons) for any row actions

### Tab Navigation
- **Style**: Horizontal tabs switching between "구독 신청" and "광고 신청" data
- **Active State**: Border-b-2 border-primary, text-primary
- **Inactive**: text-slate-400 hover:text-slate-200

---

## Images

**Hero Image**: Modern illustration or photo of a young professional (20s-30s Korean) looking relieved/happy while checking their phone with visible subscription app interface. Should convey financial freedom and ease. Place in right column of hero section.

**Value Prop Icons**: Use Heroicons library - no custom images needed, icon-based approach.

**Optional Background Elements**: Subtle abstract shapes or dots pattern in hero background for visual interest without distraction.

---

## Animation Guidelines

**Minimal and Purposeful:**
- Form input focus: Smooth ring expansion
- Button hover: Subtle scale (scale-105) and shadow increase
- Card hover: shadow elevation change
- Page transitions: Simple fade for admin dashboard
- NO scroll-triggered animations, parallax, or floating elements

---

## Accessibility & Responsive

- All forms: Clear focus states with ring-4
- Color contrast: Minimum WCAG AA (4.5:1 for text)
- Mobile: All grids stack to single column below md breakpoint
- Touch targets: Minimum 44x44px for all interactive elements
- Dark mode: Admin dashboard only, full dark theme consistency including inputs