# Getting Started with Tutorial & Layout Components

## 30-Second Quick Start

```tsx
// app/layout.tsx
'use client';

import { Header, Footer, Sidebar } from '@/components/layout';
import { SmartHelper } from '@/components/tutorial';

export default function RootLayout({ children }) {
  return (
    <div className="bg-slate-950">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1">{children}</main>
      </div>
      <SmartHelper isVisible={true} />
      <Footer />
    </div>
  );
}
```

Done! Your iGaming platform now has:
✅ Navigation header with user profile
✅ Collapsible sidebar with stats and quick actions
✅ Floating tutorial helper with poker guides
✅ Comprehensive footer with links
✅ Dark casino theme throughout

---

## File Structure

```
project/
├── components/
│   ├── tutorial/
│   │   ├── SmartHelper.tsx          ← Draggable floating widget
│   │   ├── HandRankings.tsx         ← 10 poker hands
│   │   ├── OddsCalculator.tsx       ← Odds & probability
│   │   ├── PokerFactCarousel.tsx    ← Rotating poker facts
│   │   └── index.ts                 ← Exports
│   └── layout/
│       ├── Header.tsx               ← Navigation
│       ├── Footer.tsx               ← Site footer
│       ├── Sidebar.tsx              ← Dashboard sidebar
│       └── index.ts                 ← Exports
├── hooks/
│   └── useTutorial.ts               ← Data & calculations
├── store/
│   ├── authStore.ts                 ← User auth
│   └── (other stores)
├── types/
│   └── index.ts                     ← TypeScript types
├── COMPONENTS_README.md             ← Full documentation
├── COMPONENTS_INTEGRATION.md        ← Integration guide
├── COMPONENTS_QUICK_REFERENCE.md    ← Quick ref
└── GETTING_STARTED.md               ← This file
```

---

## Installation & Setup

### 1. Verify Dependencies

```bash
npm list react framer-motion lucide-react zustand tailwindcss
```

All these should be installed. If not:
```bash
npm install framer-motion lucide-react
```

### 2. Check File Locations

Components should be in:
- `/components/tutorial/` (4 files + index.ts)
- `/components/layout/` (3 files + index.ts)

### 3. Import in Your Layout

```tsx
import { Header, Footer, Sidebar } from '@/components/layout';
import { SmartHelper } from '@/components/tutorial';
```

### 4. Add to Your Layout Component

Already done above!

---

## Component Overview

### Tutorial Components

**SmartHelper** - Main Learning Widget
- 3 tabs with educational content
- Draggable floating panel
- Minimize/maximize
- Located bottom-right by default

**HandRankings** - Poker Hand Guide
- All 10 poker hands
- Probabilities and examples
- Color-coded by strength

**OddsCalculator** - Probability Tool
- Hand strength percentage
- Flush/straight draw odds
- Number of outs
- Strategic tips

**PokerFactCarousel** - Fun Facts
- Auto-rotating poker facts
- Manual navigation
- Smooth animations

### Layout Components

**Header**
- Logo and company name
- Navigation menu
- User profile dropdown
- Notifications bell
- Mobile responsive

**Footer**
- Company information
- Contact details
- Link sections
- Social media
- Responsible gambling message

**Sidebar**
- User profile card
- Statistics cards
- Quick action buttons
- Recent games list
- Promotions/bonuses
- Collapses on mobile

---

## Common Integration Patterns

### Pattern 1: Full Dashboard Layout

```tsx
'use client';

import { Header, Footer, Sidebar } from '@/components/layout';
import { SmartHelper } from '@/components/tutorial';
import { useState } from 'react';

export default function DashboardLayout({ children }) {
  const [showHelper, setShowHelper] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header with navigation */}
      <Header />

      {/* Main content area with sidebar */}
      <div className="flex pt-16">
        <Sidebar 
          isCollapsed={sidebarCollapsed}
          onToggle={setSidebarCollapsed}
        />
        
        {/* Main content adjusts for sidebar */}
        <main className={`flex-1 transition-all ${
          sidebarCollapsed ? 'ml-20' : 'ml-80'
        }`}>
          {children}
        </main>
      </div>

      {/* Floating tutorial helper */}
      <SmartHelper 
        isVisible={showHelper}
        onClose={() => setShowHelper(false)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
```

### Pattern 2: Minimal Mobile Layout

```tsx
'use client';

import { Header, Footer } from '@/components/layout';
import { SmartHelper } from '@/components/tutorial';

export default function MinimalLayout({ children }) {
  return (
    <div className="bg-slate-950">
      <Header />
      <main className="pt-16 pb-16">
        {children}
      </main>
      <SmartHelper isVisible={true} />
      <Footer />
    </div>
  );
}
```

### Pattern 3: Landing Page

```tsx
'use client';

import { Header, Footer } from '@/components/layout';
import { PokerFactCarousel } from '@/components/tutorial';

export default function LandingPage() {
  return (
    <div className="bg-slate-950">
      <Header />
      
      <main className="pt-16 pb-20">
        {/* Hero section */}
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Welcome to PokerVault
          </h1>
          <p className="text-xl text-slate-400 mb-8">
            Premium poker and casino gaming
          </p>
        </section>

        {/* Fun fact carousel */}
        <section className="max-w-2xl mx-auto px-4 mb-12">
          <PokerFactCarousel />
        </section>

        {/* More content... */}
      </main>

      <Footer />
    </div>
  );
}
```

---

## Customization

### Change Colors

In any component, replace color classes:

```tsx
// From blue theme
from-blue-600 to-blue-700

// To purple theme
from-purple-600 to-purple-700
```

Common color pairs:
- Blue: `from-blue-600 to-blue-700`
- Purple: `from-purple-600 to-purple-700`
- Green: `from-green-600 to-green-700`
- Red: `from-red-600 to-red-700`

### Change Position of SmartHelper

In `SmartHelper.tsx`, change the className:

```tsx
// Current: bottom-right
className="fixed bottom-6 right-6 ..."

// Change to top-right
className="fixed top-6 right-6 ..."

// Or top-left
className="fixed top-6 left-6 ..."
```

### Adjust Sidebar Width

In `Sidebar.tsx`, modify the animate width:

```tsx
// Current: 80px collapsed, 320px expanded
animate={{ width: collapsed ? '80px' : '320px' }}

// Change to your preference
animate={{ width: collapsed ? '60px' : '280px' }}
```

### Change Carousel Auto-Rotate Time

In `PokerFactCarousel.tsx`, modify the interval:

```tsx
// Current: 8000ms (8 seconds)
setInterval(() => {
  // rotate
}, 8000);

// Change to: 5000ms (5 seconds)
}, 5000);
```

---

## Verification Checklist

- [ ] All files created in `/components/tutorial/` and `/components/layout/`
- [ ] Index files export all components
- [ ] `useTutorial.ts` has useState/useEffect imports
- [ ] Components have `'use client'` directive
- [ ] Header displays with navigation
- [ ] Footer displays at bottom
- [ ] Sidebar collapses on toggle
- [ ] SmartHelper is draggable
- [ ] Hand rankings display 10 cards
- [ ] Odds calculator shows progress bars
- [ ] Carousel rotates every 8 seconds
- [ ] Mobile responsive (test on small screen)
- [ ] No TypeScript errors

---

## Testing

### Test Header
- [ ] Click navigation links
- [ ] Open profile dropdown
- [ ] Click notifications bell
- [ ] Test mobile menu on small screen

### Test Footer
- [ ] Scroll to bottom to see footer
- [ ] Click footer links
- [ ] Check responsible gambling message

### Test Sidebar
- [ ] Click collapse/expand button
- [ ] Main content shifts width
- [ ] Stats display correctly
- [ ] Quick actions are clickable

### Test Tutorial Components
- [ ] SmartHelper opens and closes
- [ ] Can drag SmartHelper around
- [ ] Click tabs to switch content
- [ ] Minimize/maximize works
- [ ] Hand rankings scroll
- [ ] Odds calculator shows all metrics
- [ ] Carousel auto-rotates
- [ ] Can navigate carousel with arrows

---

## Performance Tips

1. **Lazy Load Tutorial on Certain Pages**
```tsx
import dynamic from 'next/dynamic';

const SmartHelper = dynamic(() => 
  import('@/components/tutorial').then(m => m.SmartHelper),
  { ssr: false }
);
```

2. **Only Show Sidebar When Authenticated**
```tsx
import { useAuthStore } from '@/store';

const { isAuthenticated } = useAuthStore();

{isAuthenticated && <Sidebar />}
```

3. **Memoize Components**
```tsx
import { memo } from 'react';

const MemoizedSidebar = memo(Sidebar);
```

---

## Common Issues

### Sidebar not showing
**Solution:** Check if user is authenticated via `useAuthStore`

### Components look dark/different
**Solution:** Verify Tailwind CSS is properly configured

### Animations not smooth
**Solution:** Ensure Framer Motion is installed: `npm install framer-motion`

### Icons not showing
**Solution:** Verify lucide-react is installed: `npm install lucide-react`

### Type errors
**Solution:** Check that `@/types` and `@/store` paths are correct in `tsconfig.json`

---

## Next Steps

1. ✅ Components created
2. ✅ Imports verified
3. → **Integrate into your layout** (5 minutes)
4. → Customize colors to match brand
5. → Test on mobile devices
6. → Deploy to production

---

## Resources

- **Complete Guide:** `COMPONENTS_README.md`
- **Integration Examples:** `COMPONENTS_INTEGRATION.md`
- **Quick Reference:** `COMPONENTS_QUICK_REFERENCE.md`
- **Hook Documentation:** `/hooks/useTutorial.ts`
- **Type Definitions:** `/types/index.ts`

---

## Support

For questions or issues:
1. Check the documentation files
2. Review component comments in the code
3. Verify all dependencies are installed
4. Check browser console for errors
5. Test on different screen sizes

---

## You're Ready!

Your iGaming platform now has professional-grade tutorial and layout components. Enjoy! 🎉

```tsx
// Copy this into your layout.tsx and you're good to go:
import { Header, Footer, Sidebar } from '@/components/layout';
import { SmartHelper } from '@/components/tutorial';

export default function RootLayout({ children }) {
  return (
    <div className="bg-slate-950">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1">{children}</main>
      </div>
      <SmartHelper isVisible={true} />
      <Footer />
    </div>
  );
}
```
