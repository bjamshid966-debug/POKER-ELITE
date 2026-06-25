# Components Quick Reference

## File Structure

```
components/
├── tutorial/
│   ├── SmartHelper.tsx          (615 lines) - Main floating tutorial panel
│   ├── HandRankings.tsx         (125 lines) - 10 poker hand rankings grid
│   ├── OddsCalculator.tsx       (197 lines) - Win probability & odds display
│   ├── PokerFactCarousel.tsx    (98 lines)  - Auto-rotating poker facts
│   └── index.ts                 (7 lines)   - Barrel exports
└── layout/
    ├── Header.tsx              (208 lines) - Navigation & user profile
    ├── Footer.tsx              (257 lines) - Footer with links & info
    ├── Sidebar.tsx             (390 lines) - Dashboard with user stats
    └── index.ts                (4 lines)   - Barrel exports
```

**Total Lines of Code:** 1,470

---

## Component Imports

```tsx
// Tutorial Components
import { SmartHelper } from '@/components/tutorial';
import { HandRankings } from '@/components/tutorial';
import { OddsCalculator } from '@/components/tutorial';
import { PokerFactCarousel } from '@/components/tutorial';

// Or use barrel import
import { SmartHelper, HandRankings, OddsCalculator, PokerFactCarousel } from '@/components/tutorial';

// Layout Components
import { Header, Footer, Sidebar } from '@/components/layout';
```

---

## Component Props Quick Reference

### SmartHelper
```tsx
<SmartHelper 
  isVisible={true}        // Optional: Show/hide
  onClose={() => {...}}   // Optional: Called on close
/>
```

### Sidebar
```tsx
<Sidebar 
  isCollapsed={false}           // Optional: Initial state
  onToggle={(collapsed) => {}}  // Optional: Called on toggle
/>
```

### Header
```tsx
<Header />  // No props
```

### Footer
```tsx
<Footer />  // No props
```

### HandRankings
```tsx
<HandRankings />  // No props
```

### OddsCalculator
```tsx
<OddsCalculator />  // No props - uses sample cards
```

### PokerFactCarousel
```tsx
<PokerFactCarousel />  // No props
```

---

## Common Use Cases

### 1. Full Layout with All Components
```tsx
<div>
  <Header />
  <div className="flex">
    <Sidebar />
    <main>{children}</main>
  </div>
  <SmartHelper isVisible={true} />
  <Footer />
</div>
```

### 2. Poker Education Page
```tsx
<div>
  <PokerFactCarousel />
  <HandRankings />
</div>
```

### 3. Player Dashboard
```tsx
<div>
  <OddsCalculator />
  <Sidebar />
  {/* other dashboard content */}
</div>
```

### 4. Minimal Layout (Mobile)
```tsx
<div>
  <Header />
  <main>{children}</main>
  <SmartHelper isVisible={showHelper} />
  <Footer />
  {/* Hide Sidebar on mobile */}
</div>
```

---

## Styling Classes Used

### Dark Theme Colors
- `from-slate-950` - Darkest background
- `from-slate-900` - Dark background
- `from-slate-800` - Medium background
- `text-slate-400` - Muted text
- `text-white` - Primary text

### Accent Colors
- `from-blue-600 to-blue-700` - Primary actions
- `from-green-400` - Success/profit
- `from-red-400` - Loss/warning
- `from-amber-600` - Golden/special
- `from-purple-600` - Secondary actions

### Gradients
- `bg-gradient-to-br` - Background gradients
- `bg-gradient-to-r` - Horizontal gradients

---

## Key Features Summary

| Component | Key Features |
|-----------|-------------|
| **SmartHelper** | Draggable, 3 tabs, minimize toggle, close button |
| **HandRankings** | 10 hands, probabilities, example cards, animations |
| **OddsCalculator** | Win rate, draws, outs, progress bars |
| **PokerFactCarousel** | Auto-rotate every 8s, manual nav, smooth transitions |
| **Header** | Responsive nav, profile dropdown, notifications |
| **Footer** | Links, contact, social, responsible gaming banner |
| **Sidebar** | User stats, quick actions, recent games, promotions |

---

## Dependencies

### Required Packages
```json
{
  "react": "^18.0+",
  "react-dom": "^18.0+",
  "next": "^15.0+",
  "framer-motion": "^latest",
  "lucide-react": "^latest",
  "zustand": "^latest",
  "tailwindcss": "^latest"
}
```

### Required Files
```
@/hooks/useTutorial    - Tutorial data & calculations
@/types               - TypeScript interfaces
@/store               - Zustand stores (auth, poker, casino)
@/lib/utils           - Utility functions
```

---

## Animation Props

All Framer Motion animations use:
- `type: 'spring'` - Natural motion
- `stiffness: 100-300` - Speed
- `damping: 20-30` - Bounce reduction
- `duration: 0.2-0.8` - Timing

---

## Responsive Breakpoints

Components respond to Tailwind breakpoints:
- **sm:** 640px (small tablets)
- **md:** 768px (medium tablets)
- **lg:** 1024px (laptops)
- **xl:** 1280px (desktops)

Hidden on mobile:
- Navigation links in Header
- Sidebar (only on authenticated pages)

---

## Event Handlers

### Header
- `onClick` profile dropdown
- `onClick` notifications
- `onClick` mobile menu toggle

### Sidebar
- `onClick` collapse/expand toggle
- `onClick` quick action buttons
- `onClick` recent games
- `onClick` promotions

### SmartHelper
- `onDrag` for repositioning
- `onClick` tab switching
- `onClick` minimize/maximize
- `onClick` close button

### PokerFactCarousel
- `onClick` previous/next navigation
- `onClick` progress dot navigation

---

## Authentication Integration

Components check `useAuthStore`:
```tsx
const { currentUser, isAuthenticated } = useAuthStore();

// Only render Sidebar if authenticated
{isAuthenticated && <Sidebar />}

// Show user balance in Header
{currentUser && `$${currentUser.balance}`}
```

---

## Data Sources

### useTutorial Hook Functions
```tsx
useHandRankings()         // Returns HAND_RANKINGS array
useTutorialArticles()     // Returns ARTICLES array
usePokerFacts()           // Returns current fact + all facts
useOddsCalculator(playerCards, communityCards) // Returns odds calculation
```

---

## Customization Quick Tips

### Change Colors
Search and replace in component:
```tsx
from-blue-600      → from-purple-600
to-blue-700        → to-purple-700
text-blue-200      → text-purple-200
```

### Change Animation Speed
Modify transition in Framer Motion:
```tsx
stiffness: 100     → stiffness: 200  (faster)
damping: 20        → damping: 10     (bouncier)
duration: 0.3      → duration: 0.6   (slower)
```

### Change Layout Spacing
Modify Tailwind classes:
```tsx
p-4      → p-6      (more padding)
gap-4    → gap-6    (wider gaps)
w-96     → w-80     (narrower)
```

---

## Browser Compatibility

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+
✅ iOS Safari 14+
✅ Chrome Mobile

---

## Performance Tips

1. Lazy load `SmartHelper` on needed pages
2. Memoize expensive calculations
3. Use `next/dynamic` for code splitting
4. Optimize images in avatar URLs
5. Monitor animation frame rates in DevTools

---

## TypeScript Types

### Component Props
```tsx
export interface SmartHelperProps {
  isVisible?: boolean;
  onClose?: () => void;
}

export interface SidebarProps {
  isCollapsed?: boolean;
  onToggle?: (collapsed: boolean) => void;
}
```

### Data Types
```tsx
import type { 
  HandRankingInfo,
  OddsCalculation,
  TutorialArticle,
  Card,
  User 
} from '@/types';
```

---

## Common Errors & Fixes

| Error | Fix |
|-------|-----|
| Component not rendering | Add `'use client'` directive |
| Styles not applied | Verify Tailwind CSS config |
| Animations jerky | Check GPU acceleration enabled |
| Icons not showing | Verify lucide-react installed |
| State not updating | Check Zustand store setup |
| Sidebar not visible | Check authentication status |

---

## File Locations

| Component | Path |
|-----------|------|
| SmartHelper | `/components/tutorial/SmartHelper.tsx` |
| HandRankings | `/components/tutorial/HandRankings.tsx` |
| OddsCalculator | `/components/tutorial/OddsCalculator.tsx` |
| PokerFactCarousel | `/components/tutorial/PokerFactCarousel.tsx` |
| Header | `/components/layout/Header.tsx` |
| Footer | `/components/layout/Footer.tsx` |
| Sidebar | `/components/layout/Sidebar.tsx` |

---

## Next Steps

1. Copy components to your project
2. Import in your layout
3. Customize colors to match brand
4. Connect auth store
5. Test responsiveness
6. Deploy to production

---

## Support Resources

- **Full Documentation:** `COMPONENTS_README.md`
- **Integration Guide:** `COMPONENTS_INTEGRATION.md`
- **Hook Reference:** `/hooks/useTutorial.ts`
- **Type Definitions:** `/types/index.ts`
- **Store Reference:** `/store/index.ts`

---

## Version Info

- **Created:** June 2026
- **Next.js:** 15.x
- **React:** 18.x
- **TypeScript:** 5.x
- **Tailwind CSS:** 3.x
- **Framer Motion:** Latest
