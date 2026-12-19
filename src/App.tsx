import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { CartDrawer } from './components/CartDrawer';
import { GrowersView } from './components/GrowersView';
import { HeaderNav } from './components/HeaderNav';
import { AccountView, OrdersView } from './components/OrdersAndAccountView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { SellView } from './components/SellView';
import { ShopView } from './components/ShopView';
import { SubscriptionsView } from './components/SubscriptionsView';
import { computeBouquetPrice, STUDIO_CATALOG } from './data/studioCatalog';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from './firebase';
import type {
  AppView,
  BouquetSize,
  CartItem,
  CurrencyCode,
  FavoriteFlower,
  FlowerCategory,
  FlowerListing,
  FlowerOccasion,
  FlowerOrder,
  FlowerSubscription,
  OrderStatus,
  PalettePreference,
  PaymentMethod,
  SubscriptionCadence,
  UserProfile,
} from './types';

function makeSafeId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 14)
      : Math.random().toString(36).slice(2, 16);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

const CART_STORAGE_KEY = 'moitalel_flowers_bag_ksh_v2';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('shop');
  const [initialShopCategory, setInitialShopCategory] = useState<'all' | FlowerCategory>('all');
  const currency: CurrencyCode = 'KES';

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const [marketListings, setMarketListings] = useState<FlowerListing[]>([]);
  const [loadingListings, setLoadingListings] = useState(true);
  const [myListings, setMyListings] = useState<FlowerListing[]>([]);
  const [buyerOrders, setBuyerOrders] = useState<FlowerOrder[]>([]);
  const [sellerOrders, setSellerOrders] = useState<FlowerOrder[]>([]);
  const [favorites, setFavorites] = useState<FavoriteFlower[]>([]);
  const [subscriptions, setSubscriptions] = useState<FlowerSubscription[]>([]);

  const [selectedFlower, setSelectedFlower] = useState<FlowerListing | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3000);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.removeItem('moitalel_flowers_currency_v1');
    } catch {
      // ignore
    }
  }, []);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Load public marketplace listings (active only) once on boot
  const loadPublicListings = useCallback(async () => {
    setLoadingListings(true);
    const path = 'flowers';
    try {
      const q = query(
        collection(db, path),
        where('status', '==', 'active'),
        limit(40)
      );
      const snap = await getDocs(q);
      const docs = snap.docs.map((d) => ({ ...(d.data() as FlowerListing), id: d.id }));
      setMarketListings(docs);
    } catch (error) {
      // Keep storefront resilient if offline or before rules deploy
      console.warn('Unable to load community listings:', error);
    } finally {
      setLoadingListings(false);
    }
  }, []);

  useEffect(() => {
    void loadPublicListings();
  }, [loadPublicListings]);

  // Load private user profile, favorites, orders, seller listings, and subscriptions when authenticated
  const loadUserData = useCallback(async (currentUser: User) => {
    const uid = currentUser.uid;
    try {
      // 1. User profile
      const userRef = doc(db, 'users', uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        setProfile(userSnap.data() as UserProfile);
      } else {
        const freshProfile: UserProfile = {
          uid,
          displayName: (currentUser.displayName || 'Flower Lover').slice(0, 80),
          email: (currentUser.email || '').slice(0, 120),
          shopName: '',
          location: '',
          role: 'buyer',
        };
        await setDoc(userRef, {
          ...freshProfile,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setProfile(freshProfile);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
    }

    try {
      const [favSnap, buyerSnap, sellerSnap, myListSnap, subSnap] = await Promise.all([
        getDocs(query(collection(db, 'favorites'), where('userId', '==', uid), limit(50))),
        getDocs(query(collection(db, 'orders'), where('buyerId', '==', uid), limit(50))),
        getDocs(query(collection(db, 'orders'), where('sellerId', '==', uid), limit(50))),
        getDocs(query(collection(db, 'flowers'), where('sellerId', '==', uid), limit(50))),
        getDocs(query(collection(db, 'subscriptions'), where('userId', '==', uid), limit(20))),
      ]);

      setFavorites(
        favSnap.docs.map((d) => ({ ...(d.data() as Omit<FavoriteFlower, 'id'>), id: d.id }))
      );
      setBuyerOrders(
        buyerSnap.docs
          .map((d) => ({ ...(d.data() as FlowerOrder), id: d.id }))
          .sort((a, b) => (b.deliveryDate || '').localeCompare(a.deliveryDate || ''))
      );
      setSellerOrders(
        sellerSnap.docs
          .map((d) => ({ ...(d.data() as FlowerOrder), id: d.id }))
          .sort((a, b) => (b.deliveryDate || '').localeCompare(a.deliveryDate || ''))
      );
      setMyListings(
        myListSnap.docs.map((d) => ({ ...(d.data() as FlowerListing), id: d.id }))
      );
      setSubscriptions(
        subSnap.docs.map((d) => ({ ...(d.data() as FlowerSubscription), id: d.id }))
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'user-collections');
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    if (!user) {
      setProfile(null);
      setFavorites([]);
      setBuyerOrders([]);
      setSellerOrders([]);
      setMyListings([]);
      setSubscriptions([]);
      return;
    }
    void loadUserData(user);
  }, [authReady, user, loadUserData]);

  const combinedListings = useMemo(() => {
    const seen = new Set<string>();
    const merged: FlowerListing[] = [];
    for (const item of [...marketListings, ...STUDIO_CATALOG]) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        merged.push(item);
      }
    }
    return merged;
  }, [marketListings]);

  const favoriteIds = useMemo(
    () => new Set(favorites.map((f) => f.flowerId)),
    [favorites]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleSignIn = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      notify('Signed in to Moitalel Flowers');
    } catch (error) {
      console.error('Sign in failed:', error);
      notify('Sign-in was cancelled or blocked.');
    }
  }, [notify]);

  const handleSignOut = useCallback(async () => {
    await signOut(auth);
    notify('Signed out');
  }, [notify]);

  const handleNavigate = useCallback((view: AppView) => {
    setActiveView(view);
    if (view !== 'shop') setInitialShopCategory('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback(
    (payload: {
      flower: FlowerListing;
      size: BouquetSize;
      vaseAdded: boolean;
      quantity: number;
      giftNote: string;
    }) => {
      const unitPrice = computeBouquetPrice(
        payload.flower.price,
        payload.size,
        payload.vaseAdded
      );
      const key = `${payload.flower.id}_${payload.size}_${payload.vaseAdded ? 'v' : 'n'}_${payload.giftNote}`;
      setCartItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: Math.min(20, i.quantity + payload.quantity) } : i
          );
        }
        return [
          ...prev,
          {
            key,
            flower: payload.flower,
            size: payload.size,
            vaseAdded: payload.vaseAdded,
            quantity: payload.quantity,
            unitPrice,
            giftNote: payload.giftNote,
          },
        ];
      });
      notify(`Added ${payload.flower.title} to bag`);
    },
    [notify]
  );

  const handleQuickAdd = useCallback(
    (flower: FlowerListing) => {
      handleAddToCart({
        flower,
        size: 'standard',
        vaseAdded: false,
        quantity: 1,
        giftNote: '',
      });
      setCartOpen(true);
    },
    [handleAddToCart]
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleToggleFavorite = useCallback(
    async (flower: FlowerListing) => {
      if (!user) {
        notify('Sign in with Google to save bouquets');
        setActiveView('account');
        return;
      }
      const existingFav = favorites.find((f) => f.flowerId === flower.id);
      if (existingFav) {
        try {
          await deleteDoc(doc(db, 'favorites', existingFav.id));
          setFavorites((prev) => prev.filter((f) => f.id !== existingFav.id));
          notify('Removed from saved bouquets');
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, `favorites/${existingFav.id}`);
        }
      } else {
        const favId = `${user.uid}_${flower.id}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
        const favData = {
          userId: user.uid,
          flowerId: flower.id.slice(0, 128),
          title: flower.title.slice(0, 80),
          origin: flower.origin.slice(0, 80),
          price: Number(flower.price),
          imagePreset: flower.imagePreset.slice(0, 240),
          createdAt: serverTimestamp(),
        };
        try {
          await setDoc(doc(db, 'favorites', favId), favData);
          setFavorites((prev) => [
            ...prev,
            {
              id: favId,
              userId: user.uid,
              flowerId: favData.flowerId,
              title: favData.title,
              origin: favData.origin,
              price: favData.price,
              imagePreset: favData.imagePreset,
            },
          ]);
          notify(`Saved ${flower.title}`);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `favorites/${favId}`);
        }
      }
    },
    [user, favorites, notify]
  );

  const handleRemoveFavorite = useCallback(async (favId: string) => {
    try {
      await deleteDoc(doc(db, 'favorites', favId));
      setFavorites((prev) => prev.filter((f) => f.id !== favId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `favorites/${favId}`);
    }
  }, []);

  const handlePlaceOrders = useCallback(
    async (details: {
      recipientName: string;
      recipientPhone: string;
      deliveryAddress: string;
      deliveryDate: string;
      paymentMethod: PaymentMethod;
    }): Promise<string[]> => {
      if (!user) throw new Error('Sign in required to place an order.');
      const createdIds: string[] = [];
      const createdOrders: FlowerOrder[] = [];

      for (const item of cartItems) {
        const orderId = makeSafeId('ord');
        const unitPrice = Math.round(Number(item.unitPrice));
        const qty = Math.max(1, Math.min(50, Math.round(item.quantity)));
        const totalPrice = unitPrice * qty;
        const orderPayload = {
          id: orderId,
          buyerId: user.uid,
          buyerName: (profile?.displayName || user.displayName || 'Customer').slice(0, 80),
          sellerId: item.flower.sellerId.slice(0, 128),
          sellerName: item.flower.sellerName.slice(0, 80),
          flowerId: item.flower.id.slice(0, 128),
          flowerTitle: item.flower.title.slice(0, 80),
          imagePreset: item.flower.imagePreset.slice(0, 240),
          quantity: qty,
          unitPrice,
          totalPrice,
          size: item.size,
          vaseAdded: item.vaseAdded,
          giftNote: item.giftNote.slice(0, 280),
          deliveryDate: details.deliveryDate.slice(0, 20),
          deliveryAddress: details.deliveryAddress.slice(0, 240),
          recipientName: details.recipientName.slice(0, 80),
          recipientPhone: details.recipientPhone.slice(0, 40),
          paymentMethod: details.paymentMethod,
          status: 'confirmed' as const,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        try {
          await setDoc(doc(db, 'orders', orderId), orderPayload);
          createdIds.push(orderId);
          createdOrders.push(orderPayload);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `orders/${orderId}`);
        }
      }

      setBuyerOrders((prev) => [...createdOrders, ...prev]);
      setCartItems([]);
      return createdIds;
    },
    [user, profile, cartItems]
  );

  const handleCancelOrder = useCallback(
    async (orderId: string) => {
      try {
        await updateDoc(doc(db, 'orders', orderId), {
          status: 'cancelled',
          updatedAt: serverTimestamp(),
        });
        setBuyerOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: 'cancelled' } : o))
        );
        notify('Order cancelled');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
      }
    },
    [notify]
  );

  const handleUpdateOrderStatus = useCallback(
    async (orderId: string, nextStatus: OrderStatus) => {
      try {
        await updateDoc(doc(db, 'orders', orderId), {
          status: nextStatus,
          updatedAt: serverTimestamp(),
        });
        setSellerOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
        );
        setBuyerOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
        );
        notify(`Order marked ${nextStatus.replace(/_/g, ' ')}`);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
      }
    },
    [notify]
  );

  const handleCreateListing = useCallback(
    async (payload: {
      title: string;
      sellerName: string;
      origin: string;
      description: string;
      category: FlowerCategory;
      occasion: FlowerOccasion;
      price: number;
      stemCount: number;
      freshnessDays: number;
      stock: number;
      deliveryWindow: string;
      imagePreset: string;
    }) => {
      if (!user) throw new Error('Sign in required to publish a listing.');
      const flowerId = makeSafeId('flw');
      const listingData = {
        id: flowerId,
        sellerId: user.uid,
        sellerName: payload.sellerName,
        origin: payload.origin,
        title: payload.title,
        description: payload.description,
        category: payload.category,
        occasion: payload.occasion,
        price: Number(payload.price),
        stemCount: Number(payload.stemCount),
        freshnessDays: Number(payload.freshnessDays),
        stock: Number(payload.stock),
        deliveryWindow: payload.deliveryWindow,
        imagePreset: payload.imagePreset,
        status: 'active' as const,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await setDoc(doc(db, 'flowers', flowerId), listingData);
        const uiListing: FlowerListing = { ...listingData };
        setMyListings((prev) => [uiListing, ...prev]);
        setMarketListings((prev) => [uiListing, ...prev]);
        notify(`${payload.title} is now live in the marketplace`);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `flowers/${flowerId}`);
      }
    },
    [user, notify]
  );

  const handleToggleListingStatus = useCallback(
    async (listing: FlowerListing) => {
      const nextStatus = listing.status === 'active' ? 'paused' : 'active';
      try {
        await updateDoc(doc(db, 'flowers', listing.id), {
          status: nextStatus,
          updatedAt: serverTimestamp(),
        });
        setMyListings((prev) =>
          prev.map((l) => (l.id === listing.id ? { ...l, status: nextStatus } : l))
        );
        setMarketListings((prev) => {
          if (nextStatus === 'paused') return prev.filter((l) => l.id !== listing.id);
          return [{ ...listing, status: 'active' }, ...prev.filter((l) => l.id !== listing.id)];
        });
        notify(nextStatus === 'active' ? 'Listing activated' : 'Listing paused');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `flowers/${listing.id}`);
      }
    },
    [notify]
  );

  const handleDeleteListing = useCallback(
    async (listingId: string) => {
      try {
        await deleteDoc(doc(db, 'flowers', listingId));
        setMyListings((prev) => prev.filter((l) => l.id !== listingId));
        setMarketListings((prev) => prev.filter((l) => l.id !== listingId));
        notify('Listing removed');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `flowers/${listingId}`);
      }
    },
    [notify]
  );

  const handleCreateSubscription = useCallback(
    async (payload: {
      planName: string;
      cadence: SubscriptionCadence;
      size: BouquetSize;
      palettePreference: PalettePreference;
      pricePerDelivery: number;
      nextDeliveryDate: string;
      deliveryAddress: string;
    }) => {
      if (!user) throw new Error('Sign in required to start a subscription.');
      const subId = makeSafeId('sub');
      const subData = {
        id: subId,
        userId: user.uid,
        planName: payload.planName.slice(0, 80),
        cadence: payload.cadence,
        size: payload.size,
        palettePreference: payload.palettePreference,
        pricePerDelivery: Number(payload.pricePerDelivery),
        nextDeliveryDate: payload.nextDeliveryDate.slice(0, 20),
        deliveryAddress: payload.deliveryAddress.slice(0, 240),
        status: 'active' as const,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await setDoc(doc(db, 'subscriptions', subId), subData);
        setSubscriptions((prev) => [subData, ...prev]);
        notify(`${payload.planName} started`);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `subscriptions/${subId}`);
      }
    },
    [user, notify]
  );

  const handleToggleSubscriptionStatus = useCallback(
    async (sub: FlowerSubscription) => {
      const nextStatus = sub.status === 'active' ? 'paused' : 'active';
      try {
        await updateDoc(doc(db, 'subscriptions', sub.id), {
          status: nextStatus,
          updatedAt: serverTimestamp(),
        });
        setSubscriptions((prev) =>
          prev.map((s) => (s.id === sub.id ? { ...s, status: nextStatus } : s))
        );
        notify(nextStatus === 'active' ? 'Subscription resumed' : 'Subscription paused');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `subscriptions/${sub.id}`);
      }
    },
    [notify]
  );

  const handleSaveProfile = useCallback(
    async (patch: { displayName: string; shopName: string; location: string }) => {
      if (!user) return;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          displayName: patch.displayName,
          shopName: patch.shopName,
          location: patch.location,
          role: patch.shopName ? 'seller' : 'buyer',
          updatedAt: serverTimestamp(),
        });
        setProfile((prev) =>
          prev
            ? {
                ...prev,
                ...patch,
                role: patch.shopName ? 'seller' : 'buyer',
              }
            : prev
        );
        notify('Profile saved');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [user, notify]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F7] text-[#161B17]">
      <HeaderNav
        activeView={activeView}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1 pb-20 md:pb-0">
        {activeView === 'shop' && (
          <ShopView
            listings={combinedListings}
            loadingListings={loadingListings}
            currency={currency}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            onSelectFlower={setSelectedFlower}
            onQuickAdd={handleQuickAdd}
            onNavigateSell={() => handleNavigate('sell')}
            onNavigateSubscriptions={() => handleNavigate('subscriptions')}
            onNavigateGrowers={() => handleNavigate('growers')}
            initialCategory={initialShopCategory}
          />
        )}

        {activeView === 'growers' && (
          <GrowersView
            onShopCategory={(cat) => {
              setInitialShopCategory(cat);
              setActiveView('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBecomeSeller={() => handleNavigate('sell')}
          />
        )}

        {activeView === 'subscriptions' && (
          <SubscriptionsView
            isSignedIn={!!user}
            defaultAddress={profile?.location || ''}
            currency={currency}
            subscriptions={subscriptions}
            onSignIn={handleSignIn}
            onCreateSubscription={handleCreateSubscription}
            onToggleSubscriptionStatus={handleToggleSubscriptionStatus}
          />
        )}

        {activeView === 'sell' && (
          <SellView
            isSignedIn={!!user}
            userId={user?.uid || null}
            defaultSellerName={profile?.shopName || profile?.displayName || user?.displayName || ''}
            defaultOrigin={profile?.location || 'Naivasha Highlands, KE'}
            currency={currency}
            myListings={myListings}
            incomingOrders={sellerOrders}
            onSignIn={handleSignIn}
            onCreateListing={handleCreateListing}
            onToggleListingStatus={handleToggleListingStatus}
            onDeleteListing={handleDeleteListing}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}

        {activeView === 'orders' && (
          <OrdersView
            isSignedIn={!!user}
            currency={currency}
            orders={buyerOrders}
            onSignIn={handleSignIn}
            onCancelOrder={handleCancelOrder}
            onNavigateShop={() => handleNavigate('shop')}
          />
        )}

        {activeView === 'account' && (
          <AccountView
            isSignedIn={!!user}
            profile={profile}
            currency={currency}
            favorites={favorites}
            orderCount={buyerOrders.length}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
            onSaveProfile={handleSaveProfile}
            onRemoveFavorite={handleRemoveFavorite}
            onNavigateOrders={() => handleNavigate('orders')}
            onNavigateSell={() => handleNavigate('sell')}
          />
        )}
      </main>

      {/* Quiet Editorial Footer with Mobile App Install Prompt */}
      <footer className="border-t border-[#E2E6DF] bg-white pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <p className="font-display text-xl font-semibold text-[#161B17]">Moitalel Flowers</p>
            <p className="text-xs text-[#5A635B] leading-relaxed">
              Farm-direct floral marketplace built for web, iOS, and Android. Connect directly with highland estates, independent florists, and seasonal flower clubs.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="space-y-2 text-xs text-[#5A635B]">
              <p className="font-medium text-[#161B17]">Visit Moitalel Flowers</p>
              <p>Arboretum Drive, Nairobi</p>
              <a
                href="https://wa.me/254745226614"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#1F4432] hover:underline underline-offset-4"
                aria-label="Contact Moitalel Flowers on WhatsApp at 0745 226 614"
              >
                WhatsApp: 0745 226 614
              </a>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#5A635B]">
              <button type="button" onClick={() => handleNavigate('shop')} className="hover:text-[#161B17] cursor-pointer">
                Shop
              </button>
              <button type="button" onClick={() => handleNavigate('growers')} className="hover:text-[#161B17] cursor-pointer">
                Growers
              </button>
              <button type="button" onClick={() => handleNavigate('subscriptions')} className="hover:text-[#161B17] cursor-pointer">
                Subscriptions
              </button>
              <button type="button" onClick={() => handleNavigate('sell')} className="hover:text-[#161B17] cursor-pointer">
                Sell
              </button>
              <button type="button" onClick={() => handleNavigate('orders')} className="hover:text-[#161B17] cursor-pointer">
                Orders
              </button>
            </div>
            <PWAInstallButton variant="subtle" />
            </div>
          </div>
        </div>
        <div className="border-t border-[#F0F2EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-[#5A635B]">
            © {new Date().getFullYear()} Moitalel Flowers. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      {selectedFlower && (
        <ProductDetailModal
          flower={selectedFlower}
          currency={currency}
          isFavorite={favoriteIds.has(selectedFlower.id)}
          onToggleFavorite={handleToggleFavorite}
          onAddToCart={handleAddToCart}
          onClose={() => setSelectedFlower(null)}
        />
      )}

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        currency={currency}
        isSignedIn={!!user}
        userDisplayName={profile?.displayName || user?.displayName || ''}
        userLocation={profile?.location || ''}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onSignIn={handleSignIn}
        onPlaceOrders={handlePlaceOrders}
        onViewOrders={() => handleNavigate('orders')}
      />

      <OfflineIndicator />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-[#161B17] text-white text-xs font-medium shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
