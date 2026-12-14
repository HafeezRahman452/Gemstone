'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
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
  writeBatch,
} from 'firebase/firestore';
import { auth, db, logOut, signInWithGoogle } from '@/lib/firebase';
import { handleFirestoreError, OperationType } from '@/lib/firestoreErrors';
import type { Gemstone } from '@/lib/gemstones';
import type { MetalTypeId, SettingStyleId, SideStoneId } from '@/lib/bespoke-pricing';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'CAD';

const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  CAD: { symbol: 'CA$', rate: 1.38 },
};

export interface BagItem {
  id: string;
  sku: string;
  title: string;
  setting: string;
  priceUsd: number;
  qty: number;
  img: string;
}

export interface SavedDesignRecord {
  designId: string;
  ownerId: string;
  centerStoneSku: string;
  centerStoneTitle: string;
  carat: number;
  settingStyle: SettingStyleId;
  metalType: MetalTypeId;
  sideStones: SideStoneId;
  ringSize: string;
  engraving: string;
  stonePriceUsd: number;
  settingPriceUsd: number;
  totalPriceUsd: number;
  status: 'draft' | 'commissioned' | 'archived';
}

export interface AppointmentRecord {
  appointmentId: string;
  ownerId: string;
  fullName: string;
  email: string;
  phone: string;
  dateLabel: string;
  timeSlot: string;
  consultationType: 'virtual' | 'in-salon';
  notes: string;
  status: 'confirmed' | 'rescheduled' | 'completed' | 'cancelled';
}

export interface OrderRecord {
  orderId: string;
  ownerId: string;
  itemCount: number;
  subtotalUsd: number;
  currency: CurrencyCode;
  shippingNote: string;
  status: 'reserved' | 'concierge_review' | 'dispatched' | 'completed' | 'cancelled';
}

export type ActiveModalType =
  | null
  | 'bag'
  | 'wishlist'
  | 'search'
  | 'account'
  | 'stone'
  | 'video'
  | 'journal';

interface StoreContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatPrice: (usdAmount: number) => string;
  bag: BagItem[];
  wishlist: Gemstone[];
  savedDesigns: SavedDesignRecord[];
  appointments: AppointmentRecord[];
  orders: OrderRecord[];
  activeModal: ActiveModalType;
  setActiveModal: (modal: ActiveModalType) => void;
  inspectedStone: Gemstone | null;
  inspectStone: (stone: Gemstone) => void;
  journalIndex: number;
  openJournal: (index?: number) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  addToBag: (item: Omit<BagItem, 'id' | 'qty'>) => void;
  removeFromBag: (id: string) => void;
  updateBagQty: (id: string, delta: number) => void;
  toggleWishlist: (stone: Gemstone) => Promise<void>;
  isWishlisted: (sku: string) => boolean;
  signInClient: () => Promise<void>;
  signOutClient: () => Promise<void>;
  saveCustomDesign: (payload: Omit<SavedDesignRecord, 'designId' | 'ownerId' | 'status'>) => Promise<SavedDesignRecord | null>;
  deleteSavedDesign: (designId: string) => Promise<void>;
  createAppointment: (payload: Omit<AppointmentRecord, 'appointmentId' | 'ownerId' | 'status'>) => Promise<AppointmentRecord | null>;
  cancelAppointment: (appointmentId: string) => Promise<void>;
  submitOrder: (shippingNote?: string) => Promise<OrderRecord | null>;
  submitSourcingRequest: (desireSummary: string, email: string, budgetTier?: string) => Promise<boolean>;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const BAG_STORAGE_KEY = 'zambial_bag_v1';
const WISHLIST_STORAGE_KEY = 'zambial_wishlist_v1';
const CURRENCY_STORAGE_KEY = 'zambial_currency_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');
  const [bag, setBag] = useState<BagItem[]>([]);
  const [wishlist, setWishlist] = useState<Gemstone[]>([]);
  const [savedDesigns, setSavedDesigns] = useState<SavedDesignRecord[]>([]);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [inspectedStone, setInspectedStone] = useState<Gemstone | null>(null);
  const [journalIndex, setJournalIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  // Hydrate guest persistence cleanly inside microtask to satisfy React 19 lint rules
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const storedBag = localStorage.getItem(BAG_STORAGE_KEY);
        if (storedBag) setBag(JSON.parse(storedBag));
        const storedWish = localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (storedWish) setWishlist(JSON.parse(storedWish));
        const storedCurrency = localStorage.getItem(CURRENCY_STORAGE_KEY) as CurrencyCode | null;
        if (storedCurrency && storedCurrency in CURRENCY_RATES) {
          setCurrencyState(storedCurrency);
        }
      } catch {
        // Ignore storage errors in sandboxed iframes
      }
    });
  }, []);

  const ensureUserProfile = useCallback(async (fbUser: User, preferred: CurrencyCode = 'USD') => {
    const profilePath = `users/${fbUser.uid}`;
    const userRef = doc(db, 'users', fbUser.uid);
    try {
      const snap = await getDoc(userRef);
      if (!snap.exists()) {
        await setDoc(userRef, {
          uid: fbUser.uid,
          displayName: (fbUser.displayName || 'Collector').slice(0, 120),
          email: (fbUser.email || 'client@zambial.com').slice(0, 180),
          photoURL: (fbUser.photoURL || '').slice(0, 500),
          preferredCurrency: preferred,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        const data = snap.data();
        if (data?.preferredCurrency && data.preferredCurrency in CURRENCY_RATES) {
          setCurrencyState(data.preferredCurrency as CurrencyCode);
        }
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, profilePath);
    }
  }, []);

  const loadClientVaultData = useCallback(async (uid: string) => {
    try {
      const [wishSnap, designSnap, aptSnap, ordSnap] = await Promise.all([
        getDocs(query(collection(db, `users/${uid}/wishlist`), limit(50))),
        getDocs(query(collection(db, `users/${uid}/savedDesigns`), limit(50))),
        getDocs(query(collection(db, 'appointments'), where('ownerId', '==', uid), limit(50))),
        getDocs(query(collection(db, 'orders'), where('ownerId', '==', uid), limit(50))),
      ]);

      if (!wishSnap.empty) {
        const cloudWish: Gemstone[] = wishSnap.docs.map((d) => {
          const data = d.data();
          return {
            sku: String(data.sku),
            title: String(data.title),
            type: (data.type || 'Emerald') as Gemstone['type'],
            shape: (data.shape || 'Emerald Cut') as Gemstone['shape'],
            carat: Number(data.carat || 1),
            origin: 'Vault Provenance Verified',
            treatment: 'Certified',
            cert: (data.cert || 'GIA') as Gemstone['cert'],
            priceUsd: Number(data.priceUsd || 0),
            dimensionsMm: 'Verified Ratio',
            clarityGrade: 'Collector Grade',
            colorGrade: 'Fine Saturation',
            img: String(data.img || '/images/emerald_hero.jpg'),
            tagline: 'Saved to your encrypted Collector Shortlist.',
          };
        });
        setWishlist(cloudWish);
      }

      setSavedDesigns(designSnap.docs.map((d) => d.data() as SavedDesignRecord));
      setAppointments(aptSnap.docs.map((d) => d.data() as AppointmentRecord));
      setOrders(ordSnap.docs.map((d) => d.data() as OrderRecord));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `users/${uid}`);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setUser(fbUser);
      setAuthReady(true);
      if (fbUser) {
        await ensureUserProfile(fbUser, currency);
        await loadClientVaultData(fbUser.uid);
      } else {
        setSavedDesigns([]);
        setAppointments([]);
        setOrders([]);
      }
    });
    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ensureUserProfile, loadClientVaultData]);

  const setCurrency = useCallback(
    (c: CurrencyCode) => {
      setCurrencyState(c);
      try {
        localStorage.setItem(CURRENCY_STORAGE_KEY, c);
      } catch {
        // Ignore storage error
      }
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        updateDoc(userRef, {
          preferredCurrency: c,
          updatedAt: serverTimestamp(),
        }).catch((err) => handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`));
      }
    },
    [user]
  );

  const formatPrice = useCallback(
    (usdAmount: number) => {
      const cfg = CURRENCY_RATES[currency] ?? CURRENCY_RATES.USD;
      const converted = Math.round(usdAmount * cfg.rate);
      return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
    },
    [currency]
  );

  const persistBag = useCallback((nextBag: BagItem[]) => {
    setBag(nextBag);
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(nextBag));
    } catch {
      // Ignore storage error
    }
  }, []);

  const addToBag = useCallback(
    (item: Omit<BagItem, 'id' | 'qty'>) => {
      const existing = bag.find((b) => b.sku === item.sku && b.setting === item.setting);
      if (existing) {
        const updated = bag.map((b) =>
          b.id === existing.id ? { ...b, qty: Math.min(20, b.qty + 1) } : b
        );
        persistBag(updated);
      } else {
        const newItem: BagItem = {
          ...item,
          id: `${item.sku}_${Date.now()}`,
          qty: 1,
        };
        persistBag([...bag, newItem]);
      }
      showToast(`Added ${item.title} to your Atelier Bag.`);
      setActiveModal('bag');
    },
    [bag, persistBag, showToast]
  );

  const removeFromBag = useCallback(
    (id: string) => {
      persistBag(bag.filter((b) => b.id !== id));
    },
    [bag, persistBag]
  );

  const updateBagQty = useCallback(
    (id: string, delta: number) => {
      const next = bag
        .map((b) => (b.id === id ? { ...b, qty: Math.max(0, Math.min(20, b.qty + delta)) } : b))
        .filter((b) => b.qty > 0);
      persistBag(next);
    },
    [bag, persistBag]
  );

  const isWishlisted = useCallback(
    (sku: string) => wishlist.some((item) => item.sku === sku),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    async (stone: Gemstone) => {
      const exists = wishlist.some((w) => w.sku === stone.sku);
      const next = exists ? wishlist.filter((w) => w.sku !== stone.sku) : [stone, ...wishlist];
      setWishlist(next);
      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }

      if (user) {
        const path = `users/${user.uid}/wishlist/${stone.sku}`;
        try {
          await ensureUserProfile(user, currency);
          const itemRef = doc(db, 'users', user.uid, 'wishlist', stone.sku);
          if (exists) {
            await deleteDoc(itemRef);
          } else {
            await setDoc(itemRef, {
              sku: stone.sku.slice(0, 64),
              ownerId: user.uid,
              title: stone.title.slice(0, 180),
              type: stone.type.slice(0, 40),
              shape: stone.shape.slice(0, 40),
              carat: stone.carat,
              cert: stone.cert,
              priceUsd: stone.priceUsd,
              img: stone.img.slice(0, 500),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, exists ? OperationType.DELETE : OperationType.CREATE, path);
        }
      }
      showToast(exists ? `Removed ${stone.sku} from Wishlist.` : `Saved ${stone.sku} to Shortlist.`);
    },
    [wishlist, user, ensureUserProfile, currency, showToast]
  );

  const inspectStone = useCallback((stone: Gemstone) => {
    setInspectedStone(stone);
    setActiveModal('stone');
  }, []);

  const openJournal = useCallback((index = 0) => {
    setJournalIndex(index);
    setActiveModal('journal');
  }, []);

  const signInClient = useCallback(async () => {
    try {
      await signInWithGoogle();
      showToast('Signed in to your Zambial Client Vault.');
    } catch {
      showToast('Sign-in was cancelled or blocked by your browser popup settings.');
    }
  }, [showToast]);

  const signOutClient = useCallback(async () => {
    await logOut();
    showToast('Signed out of Client Vault.');
  }, [showToast]);

  const saveCustomDesign = useCallback(
    async (payload: Omit<SavedDesignRecord, 'designId' | 'ownerId' | 'status'>) => {
      if (!user) {
        setActiveModal('account');
        showToast('Sign in with Google to save custom ring configurations to your Cloud Vault.');
        return null;
      }
      const designId = `dsn_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const path = `users/${user.uid}/savedDesigns/${designId}`;
      try {
        await ensureUserProfile(user, currency);
        const docPayload: SavedDesignRecord = {
          ...payload,
          designId,
          ownerId: user.uid,
          ringSize: payload.ringSize.slice(0, 16),
          engraving: payload.engraving.slice(0, 24),
          centerStoneTitle: payload.centerStoneTitle.slice(0, 180),
          status: 'draft',
        };
        await setDoc(doc(db, 'users', user.uid, 'savedDesigns', designId), {
          ...docPayload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setSavedDesigns((prev) => [docPayload, ...prev]);
        showToast('Custom ring configuration saved to your Client Vault.');
        return docPayload;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [user, ensureUserProfile, currency, showToast]
  );

  const deleteSavedDesign = useCallback(
    async (designId: string) => {
      if (!user) return;
      const path = `users/${user.uid}/savedDesigns/${designId}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'savedDesigns', designId));
        setSavedDesigns((prev) => prev.filter((d) => d.designId !== designId));
        showToast('Removed saved ring configuration.');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [user, showToast]
  );

  const createAppointment = useCallback(
    async (payload: Omit<AppointmentRecord, 'appointmentId' | 'ownerId' | 'status'>) => {
      if (!user) {
        setActiveModal('account');
        showToast('Please sign in with Google to finalize and lock your private gemologist slot.');
        return null;
      }
      const appointmentId = `apt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const path = `appointments/${appointmentId}`;
      try {
        const cleanRecord: AppointmentRecord = {
          appointmentId,
          ownerId: user.uid,
          fullName: payload.fullName.trim().slice(0, 120),
          email: payload.email.trim().slice(0, 180),
          phone: payload.phone.trim().slice(0, 40),
          dateLabel: payload.dateLabel.trim().slice(0, 40),
          timeSlot: payload.timeSlot.trim().slice(0, 24),
          consultationType: payload.consultationType,
          notes: payload.notes.trim().slice(0, 500),
          status: 'confirmed',
        };
        await setDoc(doc(db, 'appointments', appointmentId), {
          ...cleanRecord,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setAppointments((prev) => [cleanRecord, ...prev]);
        showToast(`Confirmed ${cleanRecord.consultationType === 'in-salon' ? 'Fifth Avenue Salon' : 'Virtual'} session on ${cleanRecord.dateLabel}.`);
        return cleanRecord;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [user, showToast]
  );

  const cancelAppointment = useCallback(
    async (appointmentId: string) => {
      if (!user) return;
      const path = `appointments/${appointmentId}`;
      try {
        await updateDoc(doc(db, 'appointments', appointmentId), {
          status: 'cancelled',
          updatedAt: serverTimestamp(),
        });
        setAppointments((prev) =>
          prev.map((a) => (a.appointmentId === appointmentId ? { ...a, status: 'cancelled' } : a))
        );
        showToast('Appointment cancelled.');
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [user, showToast]
  );

  const submitOrder = useCallback(
    async (shippingNote = 'Insured Armored Courier · Signature Required') => {
      if (bag.length === 0) return null;
      if (!user) {
        setActiveModal('account');
        showToast('Please sign in with Google to reserve pieces and track your insured order.');
        return null;
      }
      const orderId = `ord_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const path = `orders/${orderId}`;
      try {
        const itemCount = bag.reduce((sum, i) => sum + i.qty, 0);
        const subtotalUsd = bag.reduce((sum, i) => sum + i.priceUsd * i.qty, 0);
        const batch = writeBatch(db);
        const orderRef = doc(db, 'orders', orderId);
        const header: OrderRecord = {
          orderId,
          ownerId: user.uid,
          itemCount,
          subtotalUsd,
          currency,
          shippingNote: shippingNote.slice(0, 300),
          status: 'reserved',
        };

        batch.set(orderRef, {
          ...header,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        bag.slice(0, 50).forEach((item, idx) => {
          const itemId = `itm_${idx}_${Date.now()}`;
          const itemRef = doc(db, 'orders', orderId, 'items', itemId);
          batch.set(itemRef, {
            itemId,
            orderId,
            ownerId: user.uid,
            sku: item.sku.slice(0, 64),
            title: item.title.slice(0, 180),
            setting: item.setting.slice(0, 180),
            priceUsd: item.priceUsd,
            qty: item.qty,
            createdAt: serverTimestamp(),
          });
        });

        await batch.commit();
        setOrders((prev) => [header, ...prev]);
        persistBag([]);
        setActiveModal('account');
        showToast(`Order ${orderId} reserved with insured concierge dispatch.`);
        return header;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [bag, user, currency, persistBag, showToast]
  );

  const submitSourcingRequest = useCallback(
    async (desireSummary: string, email: string, budgetTier = '$15,000 – $40,000') => {
      if (!user) {
        setActiveModal('account');
        showToast('Sign in with Google so our gemologists can attach your private sourcing brief to your Vault.');
        return false;
      }
      const requestId = `src_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const path = `sourcingRequests/${requestId}`;
      try {
        await setDoc(doc(db, 'sourcingRequests', requestId), {
          requestId,
          ownerId: user.uid,
          desireSummary: desireSummary.trim().slice(0, 300),
          email: email.trim().slice(0, 180),
          budgetTier: budgetTier.trim().slice(0, 64),
          status: 'submitted',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        showToast('Private vault sourcing request dispatched to our Fifth Avenue gemologists.');
        return true;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [user, showToast]
  );

  const isAdmin = Boolean(user?.emailVerified && user.email === 'hafeezrahman452@gmail.com');

  return (
    <StoreContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        currency,
        setCurrency,
        formatPrice,
        bag,
        wishlist,
        savedDesigns,
        appointments,
        orders,
        activeModal,
        setActiveModal,
        inspectedStone,
        inspectStone,
        journalIndex,
        openJournal,
        toast,
        showToast,
        addToBag,
        removeFromBag,
        updateBagQty,
        toggleWishlist,
        isWishlisted,
        signInClient,
        signOutClient,
        saveCustomDesign,
        deleteSavedDesign,
        createAppointment,
        cancelAppointment,
        submitOrder,
        submitSourcingRequest,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
