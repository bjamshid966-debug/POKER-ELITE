# Tutorial & Layout Components Documentation

This document describes the newly created tutorial and layout components for the iGaming platform.

## Table of Contents

- [Tutorial Components](#tutorial-components)
  - [SmartHelper](#smarthelper)
  - [HandRankings](#handrankings)
  - [OddsCalculator](#oddscalculator)
  - [PokerFactCarousel](#pokerfactcarousel)
- [Layout Components](#layout-components)
  - [Header](#header)
  - [Footer](#footer)
  - [Sidebar](#sidebar)
- [Usage Examples](#usage-examples)
- [Type Definitions](#type-definitions)

---

## Tutorial Components

Tutorial components are located in `/components/tutorial/` and are designed to educate users about poker strategy, odds, and hand rankings.

### SmartHelper

**Location:** `/components/tutorial/SmartHelper.tsx`

A draggable, floating tutorial panel with three tabbed sections. Users can minimize/maximize and reposition the widget.

**Features:**
- Three tabs: Hand Rankings, Odds Calculator, Strategy Articles
- Draggable positioning with Framer Motion
- Minimize/maximize toggle
- Dark casino theme with glass morphism
- Close button
- Automatic tab content switching

**Props:**
```typescript
interface SmartHelperProps {
  isVisible?: boolean;      // Default: true
  onClose?: () => void;     // Called when user closes the panel
}
```

**Example Usage:**
```tsx
import { SmartHelper } from '@/components/tutorial';

export default function Dashboard() {
  const [showHelper, setShowHelper] = useState(true);

  return (
    <>
      <SmartHelper 
        isVisible={showHelper} 
        onClose={() => setShowHelper(false)} 
      />
    </>
  );
}
```

### HandRankings

**Location:** `/components/tutorial/HandRankings.tsx`

Displays all 10 poker hand rankings in descending order of strength (Royal Flush → High Card).

**Features:**
- Color-coded cards by strength (red gradient for strongest, purple for weakest)
- Animated entrance with staggered animations
- Shows example cards with proper suit symbols
- Displays probability percentage for each hand
- Detailed descriptions for each ranking

**Data Source:**
Uses `HAND_RANKINGS` from `@/hooks/useTutorial`

**Hand Rankings Included:**
1. Royal Flush (0.000154%)
2. Straight Flush (0.00139%)
3. Four of a Kind (0.024%)
4. Full House (0.144%)
5. Flush (0.197%)
6. Straight (0.392%)
7. Three of a Kind (2.11%)
8. Two Pair (4.75%)
9. One Pair (42.3%)
10. High Card (50.1%)

**Example Usage:**
```tsx
import { HandRankings } from '@/components/tutorial';

export default function PokerGuide() {
  return <HandRankings />;
}
```

### OddsCalculator

**Location:** `/components/tutorial/OddsCalculator.tsx`

Displays poker odds and hand strength calculations using sample or provided cards.

**Features:**
- Animated progress bars for win rates
- Calculates:
  - Hand strength percentage
  - Flush draw probability
  - Straight draw probability
  - Number of available outs
- Visual card display with proper formatting
- Tips and strategic guidance

**Hook Used:**
`useOddsCalculator(playerCards: Card[], communityCards: Card[])`

**Example Usage:**
```tsx
import { OddsCalculator } from '@/components/tutorial';

export default function OddsTab() {
  return <OddsCalculator />;
}
```

### PokerFactCarousel

**Location:** `/components/tutorial/PokerFactCarousel.tsx`

Rotating carousel of interesting poker facts with auto-advance.

**Features:**
- Auto-rotates every 8 seconds
- Manual navigation with arrow buttons
- Progress dots for quick navigation
- Smooth animations between facts
- Dark theme with gold/amber accent

**Data Source:**
Uses `POKER_FACTS` from `@/hooks/useTutorial`

**Facts Included:**
- Historical Origins of Poker
- Dead Man's Hand
- Mathematics of Poker
- Longest Poker Game
- First World Series of Poker

**Example Usage:**
```tsx
import { PokerFactCarousel } from '@/components/tutorial';

export default function LearnSection() {
  return (
    <div className="p-6">
      <PokerFactCarousel />
    </div>
  );
}
```

---

## Layout Components

Layout components are located in `/components/layout/` and provide the main structure for your iGaming platform.

### Header

**Location:** `/components/layout/Header.tsx`

Main navigation header with logo, nav links, notifications, and user profile.

**Features:**
- Responsive navigation (desktop/mobile)
- User authentication status display
- Balance display for authenticated users
- Notification icon with pulse animation
- Profile dropdown menu (Settings, Sign Out)
- Mobile hamburger menu
- Dark theme with gradient background
- Smooth animations and hover effects

**Navigation Items:**
- Home
- Poker
- Casino
- Promotions

**Example Usage:**
```tsx
import { Header } from '@/components/layout';

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  );
}
```

### Footer

**Location:** `/components/layout/Footer.tsx`

Comprehensive footer with links, contact info, and responsible gaming message.

**Features:**
- Company information and contact details
- Social media links (Facebook, Twitter, Instagram, Email)
- Four link sections:
  - Games (Poker variants, Casino games)
  - Company (About, Careers, Press, etc.)
  - Support (Help Center, FAQ, Contact, etc.)
  - Legal (Privacy, Terms, Compliance, etc.)
- Responsible gambling banner with call-to-action
- Certifications display (SSL, Licensed)
- Current year auto-updated
- Staggered animations

**Example Usage:**
```tsx
import { Footer } from '@/components/layout';

export default function Layout({ children }) {
  return (
    <>
      <main>{children}</main>
      <Footer />
    </>
  );
}
```

### Sidebar

**Location:** `/components/layout/Sidebar.tsx`

Collapsible sidebar dashboard with user stats, quick actions, and promotions.

**Features:**
- Collapse/expand toggle
- User profile card with balance display
- Statistics grid:
  - Total Wins
  - Win Rate
  - Number of Sessions
  - Current Streak
- Quick action buttons:
  - Play Now
  - Bonuses
  - Leaderboard
- Recent games history (3 most recent)
- Active promotions with status indicators
- Responsive animations during collapse
- Only displays when user is authenticated

**Props:**
```typescript
interface SidebarProps {
  isCollapsed?: boolean;        // Initial state
  onToggle?: (collapsed: boolean) => void;  // Called on collapse/expand
}
```

**Example Usage:**
```tsx
import { Sidebar } from '@/components/layout';
import { useState } from 'react';

export default function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <>
      <Sidebar 
        isCollapsed={sidebarCollapsed}
        onToggle={setSidebarCollapsed}
      />
      <main className={sidebarCollapsed ? 'ml-20' : 'ml-80'}>
        {/* Dashboard content */}
      </main>
    </>
  );
}
```

---

## Usage Examples

### Complete Layout Example

```tsx
'use client';

import { Header, Footer, Sidebar } from '@/components/layout';
import { SmartHelper } from '@/components/tutorial';
import { useState } from 'react';

export default function RootLayout({ children }) {
  const [showHelper, setShowHelper] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      
      <div className="flex">
        <Sidebar 
          isCollapsed={sidebarCollapsed}
          onToggle={setSidebarCollapsed}
        />
        
        <main className={`flex-1 ${sidebarCollapsed ? 'ml-20' : 'ml-80'}`}>
          {children}
        </main>
      </div>

      <SmartHelper 
        isVisible={showHelper}
        onClose={() => setShowHelper(false)}
      />

      <Footer />
    </div>
  );
}
```

### Dashboard with Helper

```tsx
'use client';

import { SmartHelper, HandRankings } from '@/components/tutorial';
import { useState } from 'react';

export default function PokerDashboard() {
  const [showHelper, setShowHelper] = useState(true);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Poker Guide</h1>
      
      <section className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <HandRankings />
        </div>
        
        <aside>
          {/* Game info */}
        </aside>
      </section>

      <SmartHelper 
        isVisible={showHelper}
        onClose={() => setShowHelper(false)}
      />
    </div>
  );
}
```

---

## Type Definitions

### Tutorial Types

All types are defined in `/types/index.ts`:

```typescript
// Hand ranking information
export interface HandRankingInfo {
  rank: HandRank;
  name: string;
  description: string;
  example: Card[];
  probability: number;
}

// Odds calculation results
export interface OddsCalculation {
  winRate: number;
  flushDraw: number;
  straightDraw: number;
  outs: number;
  potOdds: number;
}

// Strategy articles
export interface TutorialArticle {
  id: string;
  title: string;
  content: string;
  category: 'strategy' | 'math' | 'psychology';
}

// Card definition
export interface Card {
  suit: Suit;      // 'hearts' | 'diamonds' | 'clubs' | 'spades'
  rank: Rank;      // '2'-'10', 'J', 'Q', 'K', 'A'
  faceUp: boolean;
}
```

---

## Styling & Theme

All components use:
- **Framework:** Tailwind CSS with dark casino theme
- **Animation:** Framer Motion for smooth transitions
- **Icons:** Lucide icons for UI elements
- **Color Scheme:**
  - Dark backgrounds: `slate-900`, `slate-950`
  - Accent colors: `blue-600`, `green-400`, `amber-600`
  - Gradients: Gold/amber for rankings, blue for actions

---

## Dependencies

Components depend on:
- `react` & `react-dom`
- `framer-motion` - Animations
- `lucide-react` - Icons
- `zustand` - State management (for stores)
- `tailwind-css` - Styling
- `@/hooks/useTutorial` - Data and calculations
- `@/store` - Global state management
- `@/types` - TypeScript definitions
- `@/lib/utils` - Utility functions (cn, etc.)

---

## Customization

### Colors

Modify gradient colors in component `className` attributes:
```tsx
// Example: Change ranking card color
className={`bg-gradient-to-br from-blue-900 to-blue-700`}
```

### Animation Speed

Adjust Framer Motion `transition` values:
```tsx
transition={{ type: 'spring', stiffness: 300, damping: 25 }}
```

### Content

Update data in `/hooks/useTutorial.ts`:
```typescript
const HAND_RANKINGS = [ /* ... */ ];
const ARTICLES = [ /* ... */ ];
const POKER_FACTS = [ /* ... */ ];
```

---

## Browser Support

All components use modern React 18+ and Next.js 15 features:
- CSS Grid/Flexbox
- CSS Custom Properties
- ES2020+ JavaScript
- Supports all modern browsers (Chrome, Firefox, Safari, Edge)

---

## Performance Optimizations

- **Lazy loading:** Components only render when visible
- **Memoization:** `useMemo` for data calculations
- **Motion constraints:** Animations use `will-change` for GPU acceleration
- **Scrollbar optimization:** Custom styled scrollbars
- **Event debouncing:** Smooth drag and drop interactions

---

## Accessibility

Components include:
- `aria-label` attributes for buttons
- Semantic HTML structure
- Keyboard navigation support
- Color contrast compliance
- Focus states for interactive elements

---

## Future Enhancements

Potential improvements:
- [ ] Multi-language support for tutorials
- [ ] Dark/Light theme toggle
- [ ] User preferences persistence
- [ ] Tutorial progress tracking
- [ ] Advanced odds calculator with real-time updates
- [ ] Leaderboard integration in Sidebar
- [ ] Push notifications in Header
- [ ] Advanced filters in Footer links
