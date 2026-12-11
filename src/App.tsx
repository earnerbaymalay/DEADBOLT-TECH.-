import {lazy, Suspense, useCallback, useEffect, useMemo, useState, type ComponentProps} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {Layout, LayoutContent, VStack} from '@astryxdesign/core/Layout';
import {LinkProvider} from '@astryxdesign/core/Link';
import {Section} from '@astryxdesign/core/Section';
import {Text} from '@astryxdesign/core/Text';
import {Theme} from '@astryxdesign/core/theme';
import {deadboltTechTheme} from './themes/deadbolt-tech/deadbolt-tech';
import {SiteHeader} from './components/SiteHeader';
import {SiteFooter} from './components/SiteFooter';
import {CartQuoteDrawer} from './components/CartQuoteDrawer';
import {HomePage} from './pages/HomePage';
import type {CartItem, PageId} from './types';

const PhonesPage = lazy(() =>
  import('./pages/PhonesPage').then((m) => ({default: m.PhonesPage})),
);
const HardeningPage = lazy(() =>
  import('./pages/HardeningPage').then((m) => ({default: m.HardeningPage})),
);
const RepairPage = lazy(() =>
  import('./pages/RepairPage').then((m) => ({default: m.RepairPage})),
);
const TrustAndStyleGuidePage = lazy(() =>
  import('./pages/TrustAndStyleGuidePage').then((m) => ({
    default: m.TrustAndStyleGuidePage,
  })),
);

const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  phones: '/phones',
  hardening: '/hardening',
  repair: '/repair',
  trust: '/trust',
};

function resolvePageFromString(raw: string | null | undefined): PageId | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (cleaned === '' || cleaned === 'home') return 'home';
  if (cleaned === 'phones' || cleaned === 'grapheneos') return 'phones';
  if (cleaned === 'hardening') return 'hardening';
  if (cleaned === 'repair' || cleaned === 'repairs') return 'repair';
  if (cleaned === 'trust' || cleaned === 'verify' || cleaned === 'about') {
    return 'trust';
  }
  return null;
}

function getPageFromLocation(): PageId {
  const queryPage = resolvePageFromString(
    new URLSearchParams(window.location.search).get('page'),
  );
  if (queryPage) return queryPage;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const pathname =
    base && window.location.pathname.startsWith(base)
      ? window.location.pathname.slice(base.length)
      : window.location.pathname;
  const pathPage = resolvePageFromString(pathname);
  return pathPage ?? 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromLocation);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    const targetPath = PAGE_PATHS[page];
    if (
      window.location.pathname !== targetPath ||
      window.location.search !== ''
    ) {
      window.history.pushState({page}, '', targetPath);
    }
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setActivePage(getPageFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const SpaLink = useMemo(() => {
    return function DeadboltSpaLink({
      href = '/',
      onClick,
      children,
      ...rest
    }: ComponentProps<'a'>) {
      const handleClick: ComponentProps<'a'>['onClick'] = (e) => {
        onClick?.(e);
        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          e.button !== 0
        ) {
          return;
        }
        try {
          const url = new URL(href, window.location.origin);
          if (url.origin !== window.location.origin) return;
          const queryTarget = resolvePageFromString(
            url.searchParams.get('page'),
          );
          const pathTarget = resolvePageFromString(url.pathname);
          const resolved = queryTarget ?? pathTarget;
          if (resolved) {
            e.preventDefault();
            handleNavigate(resolved);
          }
        } catch {
          // Let native anchor behavior handle invalid/non-URL hrefs
        }
      };

      return (
        <a href={href} onClick={handleClick} {...rest}>
          {children}
        </a>
      );
    };
  }, [handleNavigate]);

  function handleAddToCart(item: Omit<CartItem, 'quantity'>) {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? {...p, quantity: p.quantity + 1} : p,
        );
      }
      return [...prev, {...item, quantity: 1}];
    });
    setIsCartOpen(true);
  }

  function handleRemoveItem(id: string) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Theme theme={deadboltTechTheme} mode="dark">
      <LinkProvider component={SpaLink}>
        <AppShell
          height="auto"
          variant="section"
          contentPadding={0}
          topNav={
            <SiteHeader
              activePage={activePage}
              cartCount={cartCount}
              onOpenCart={() => setIsCartOpen(true)}
            />
          }
          mobileNav={{breakpoint: 'lg'}}
        >
          <Layout
            height="auto"
            contentWidth="75rem"
            footer={<SiteFooter />}
          >
            <LayoutContent padding={4} isScrollable={false}>
              <VStack paddingBlock={4}>
                {activePage === 'home' && (
                  <HomePage
                    onNavigate={handleNavigate}
                    onAddToCart={handleAddToCart}
                  />
                )}
                {activePage !== 'home' && (
                  <Suspense
                    fallback={
                      <Section variant="section" padding={5}>
                        <Text type="code" size="sm" color="secondary">
                          Loading section…
                        </Text>
                      </Section>
                    }
                  >
                    {activePage === 'phones' && (
                      <PhonesPage
                        onNavigate={handleNavigate}
                        onAddToCart={handleAddToCart}
                      />
                    )}
                    {activePage === 'hardening' && (
                      <HardeningPage
                        onNavigate={handleNavigate}
                        onAddToCart={handleAddToCart}
                      />
                    )}
                    {activePage === 'repair' && (
                      <RepairPage
                        onNavigate={handleNavigate}
                        onAddToCart={handleAddToCart}
                      />
                    )}
                    {activePage === 'trust' && (
                      <TrustAndStyleGuidePage
                        onNavigate={handleNavigate}
                        onAddToCart={handleAddToCart}
                      />
                    )}
                  </Suspense>
                )}
              </VStack>
            </LayoutContent>
          </Layout>

          <CartQuoteDrawer
            isOpen={isCartOpen}
            items={cart}
            onOpenChange={setIsCartOpen}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCart([])}
          />
        </AppShell>
      </LinkProvider>
    </Theme>
  );
}
