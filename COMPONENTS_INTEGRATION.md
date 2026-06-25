# Components Integration Guide

Quick start guide for integrating tutorial and layout components into your iGaming platform.

## Quick Start

### 1. Import Components

```tsx
// Import individual components
import { Header, Footer, Sidebar } from '@/components/layout';
import { SmartHelper, HandRankings, OddsCalculator, PokerFactCarousel } from '@/components/tutorial';

// Or use the index exports
import { SmartHelper } from '@/components/tutorial';
```

### 2. Setup Root Layout

Create your main layout with Header, Sidebar, and Footer:

```tsx
// app/layout.tsx
'use client';

import { Header, Footer, Sidebar } from '@/components/layout';
import { SmartHelper } from '@/components/tutorial';
import { useState } from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [showHelper, setShowHelper] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <html lang="en">
      <body className="bg-slate-950">
        <Header />
        
        <div className="flex min-h-screen">
          {/* Sidebar - only shows when authenticated */}
          <Sidebar 
            isCollapsed={sidebarCollapsed}
            onToggle={setSidebarCollapsed}
          />
          
          {/* Main content area with responsive margin */}
          <main className={`flex-1 transition-all duration-300 ${
            sidebarCollapsed ? 'ml-20' : 'ml-80'
          }`}>
            {children}
          </main>
        </div>

        {/* Tutorial helper - floating widget */}
        <SmartHelper 
          isVisible={showHelper}
          onClose={() => setShowHelper(false)}
        />

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
```

### 3. Use in Pages

#### Poker Game Page

```tsx
// app/poker/page.tsx
'use client';

import { HandRankings, PokerFactCarousel } from '@/components/tutorial';
import { useAuthStore } from '@/store';

export default function PokerPage() {
  const { currentUser } = useAuthStore();

  return (
    <div className="p-6 space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-white mb-2">Texas Hold'em</h1>
        <p className="text-slate-400">Master the game with our guides and tools</p>
      </header>

      {/* Featured carousel */}
      <section className="max-w-2xl">
        <PokerFactCarousel />
      </section>

      {/* Hand rankings guide */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-white mb-4">Hand Rankings</h2>
          <HandRankings />
        </div>

        <aside className="space-y-4">
          {/* Sidebar content */}
          <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <h3 className="text-lg font-bold text-white mb-2">Quick Tips</h3>
            <ul className="text-sm text-slate-300 space-y-2">
              <li>✓ Study hand rankings first</li>
              <li>✓ Learn position importance</li>
              <li>✓ Understand pot odds</li>
              <li>✓ Practice bankroll management</li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
```

#### Casino Games Page

```tsx
// app/casino/page.tsx
'use client';

import { PokerFactCarousel } from '@/components/tutorial';

export default function CasinoPage() {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold text-white mb-6">Casino Games</h1>

      {/* Fun facts carousel */}
      <section className="max-w-2xl mb-12">
        <PokerFactCarousel />
      </section>

      {/* Game grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Game cards here */}
      </section>
    </div>
  );
}
```

#### Dashboard Page

```tsx
// app/dashboard/page.tsx
'use client';

import { OddsCalculator, HandRankings } from '@/components/tutorial';
import { useAuthStore } from '@/store';

export default function DashboardPage() {
  const { currentUser, isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }

  return (
    <div className="p-6 space-y-8">
      <header>
        <h1 className="text-4xl font-bold text-white">Welcome, {currentUser?.name}!</h1>
        <p className="text-slate-400">Your balance: ${currentUser?.balance.toFixed(2)}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left column: Odds Calculator */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Odds Calculator</h2>
          <OddsCalculator />
        </section>

        {/* Right column: Quick stats and actions */}
        <section className="space-y-4">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
                Play Poker
              </button>
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition">
                Try Casino
              </button>
            </div>
          </div>

          {/* Recent stats */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4">Your Stats</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Hands Played</span>
                <span className="text-white font-bold">234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Win Rate</span>
                <span className="text-green-400 font-bold">58%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Profit</span>
                <span className="text-green-400 font-bold">+$2,450</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Full hand rankings section */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">Study Hand Rankings</h2>
        <HandRankings />
      </section>
    </div>
  );
}
```

### 4. Conditional Rendering

#### Show Helper Only on Certain Pages

```tsx
// app/layout.tsx
'use client';

import { usePathname } from 'next/navigation';
import { SmartHelper } from '@/components/tutorial';
import { useState } from 'react';

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const [showHelper, setShowHelper] = useState(true);

  // Show helper on poker and casino pages
  const showTutorialHelper = pathname.startsWith('/poker') || pathname.startsWith('/casino');

  return (
    <>
      {/* ... other layout components ... */}
      
      {showTutorialHelper && (
        <SmartHelper 
          isVisible={showHelper}
          onClose={() => setShowHelper(false)}
        />
      )}
    </>
  );
}
```

#### Show Sidebar Only for Authenticated Users

```tsx
// app/layout.tsx
'use client';

import { Header, Footer, Sidebar } from '@/components/layout';
import { useAuthStore } from '@/store';

export default function RootLayout({ children }) {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="bg-slate-950">
      <Header />
      
      <div className="flex">
        {isAuthenticated && <Sidebar />}
        <main className="flex-1">
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}
```

### 5. Customization Examples

#### Custom Tutorial Helper Position

```tsx
// Position helper at top-right instead of bottom-right
<SmartHelper 
  isVisible={showHelper}
  onClose={() => setShowHelper(false)}
/>
```

Then modify `SmartHelper.tsx`:
```tsx
className="fixed top-6 right-6 w-96 ..." // Changed from bottom-6
```

#### Dark/Light Theme Toggle

```tsx
const [isDark, setIsDark] = useState(true);

<div className={isDark ? 'dark' : 'light'}>
  <Header />
  <SmartHelper />
  <Footer />
</div>
```

#### Custom Colors for Sidebar

Modify gradient colors in `Sidebar.tsx`:
```tsx
// Change from blue to purple
className={`bg-gradient-to-br from-purple-900 to-purple-800`}
```

---

## State Management Integration

### Using Zustand Stores

Components use Zustand for global state:

```tsx
// Access user data
import { useAuthStore } from '@/store';

const { currentUser, isAuthenticated } = useAuthStore();

// Access poker game data
import { usePokerStore } from '@/store';

const { tables, currentTableId } = usePokerStore();
```

### Storing UI Preferences

Create a new Zustand store for UI preferences:

```tsx
// store/uiStore.ts
import { create } from 'zustand';

interface UIState {
  showHelper: boolean;
  sidebarCollapsed: boolean;
  setShowHelper: (visible: boolean) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  showHelper: true,
  sidebarCollapsed: false,
  setShowHelper: (visible) => set({ showHelper: visible }),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
}));
```

Then use in layout:

```tsx
import { useUIStore } from '@/store/uiStore';

export default function RootLayout({ children }) {
  const { showHelper, setShowHelper, sidebarCollapsed, setSidebarCollapsed } = useUIStore();

  return (
    <>
      <Header />
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={setSidebarCollapsed} />
      <main>{children}</main>
      <SmartHelper isVisible={showHelper} onClose={() => setShowHelper(false)} />
      <Footer />
    </>
  );
}
```

---

## Styling & Responsive Design

All components are fully responsive. Key breakpoints:

- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1024px (md)
- **Desktop:** > 1024px (lg)

Example responsive layout:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Adapts from 1 column on mobile to 3 on desktop */}
</div>
```

---

## Performance Considerations

### Lazy Loading Tutorial Components

```tsx
import dynamic from 'next/dynamic';

const SmartHelper = dynamic(() => import('@/components/tutorial').then(m => m.SmartHelper), {
  loading: () => <div>Loading...</div>,
  ssr: false,
});

export default function Page() {
  return <SmartHelper />;
}
```

### Memoization in Custom Components

```tsx
import { memo } from 'react';

const MyComponent = memo(({ data }) => (
  <div>{data}</div>
));

export default MyComponent;
```

---

## Troubleshooting

### Components not showing

1. Check `'use client'` directive at top of file
2. Verify imports are correct
3. Check z-index values if overlapping with other elements

### Styles not applied

1. Verify Tailwind CSS is configured
2. Check for conflicting CSS classes
3. Clear Next.js cache: `rm -rf .next`

### Animations not smooth

1. Ensure Framer Motion is installed: `npm install framer-motion`
2. Check GPU acceleration is enabled
3. Reduce animation complexity on low-end devices

---

## Next Steps

1. ✅ Import components into your layout
2. ✅ Customize colors and styling to match brand
3. ✅ Connect to your authentication system
4. ✅ Setup responsive breakpoints
5. ✅ Test on mobile devices
6. ✅ Monitor performance with DevTools
7. ✅ Add analytics tracking to user interactions

---

## Support

For issues or questions:
- Review the `COMPONENTS_README.md` file
- Check component prop types in the code
- Verify all dependencies are installed
- Test in different browsers
