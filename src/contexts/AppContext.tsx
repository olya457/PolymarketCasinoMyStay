import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {Share} from 'react-native';
import {blogPosts, dishes, events, requestCategories} from '../data/content';

type RequestItem = {
  id: string;
  categoryId: string;
  categoryTitle: string;
  roomNumber: string;
  description: string;
  status: 'Submitted' | 'Accepted' | 'Assigned' | 'Completed';
  createdAt: string;
};

type EventReservation = {
  id: string;
  eventId: string;
  guestName: string;
  roomNumber: string;
  guests: number;
  notes: string;
  status: 'Confirmed';
};

type CartItem = {
  dishId: string;
  quantity: number;
};

type OrderItem = {
  id: string;
  roomNumber: string;
  notes: string;
  items: CartItem[];
  total: number;
  estDelivery: string;
};

type ParkingReservation = {
  id: string;
  spot: string;
  level: number;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  status: 'Active' | 'Upcoming' | 'Completed';
};

type AppContextValue = {
  guestName: string;
  roomNumber: string;
  guestCode: string;
  codeExpanded: boolean;
  setCodeExpanded: (value: boolean) => void;
  isOnboardingDone: boolean;
  finishOnboarding: () => void;
  requests: RequestItem[];
  createRequest: (payload: {categoryId: string; roomNumber: string; description: string}) => RequestItem;
  eventReservations: EventReservation[];
  reserveEvent: (payload: {eventId: string; guests: number; notes: string; roomNumber: string}) => EventReservation;
  cart: CartItem[];
  addToCart: (dishId: string) => void;
  increaseCart: (dishId: string) => void;
  decreaseCart: (dishId: string) => void;
  clearCart: () => void;
  placeOrder: (payload: {roomNumber: string; notes: string}) => OrderItem;
  latestOrder?: OrderItem;
  parkingReservations: ParkingReservation[];
  reserveParking: (payload: {spot: string; level: number; startDate: string; startTime: string; endDate: string; endTime: string}) => ParkingReservation;
  updateParking: (id: string, payload: Partial<ParkingReservation>) => void;
  deleteParking: (id: string) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  sharedPostId?: string;
  sharePost: (id: string) => Promise<void>;
  catalogs: {
    requestCategories: typeof requestCategories;
    events: typeof events;
    dishes: typeof dishes;
    blogPosts: typeof blogPosts;
  };
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

const randomCode = () => `Poly-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
const randomId = (prefix: string) => `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;

export function AppProvider({children}: {children: React.ReactNode}) {
  const [guestCode, setGuestCode] = useState(randomCode());
  const [codeExpanded, setCodeExpanded] = useState(false);
  const [isOnboardingDone, setOnboardingDone] = useState(false);
  const [sharedPostId, setSharedPostId] = useState<string>();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [latestOrder, setLatestOrder] = useState<OrderItem>();
  const [requests, setRequests] = useState<RequestItem[]>([
    {id: 'REQ-4821', categoryId: 'housekeeping', categoryTitle: 'Housekeeping Services', roomNumber: '2847', description: 'Evening turndown service with aromatherapy', status: 'Assigned', createdAt: '8:30 PM'},
    {id: 'REQ-4809', categoryId: 'comfort', categoryTitle: 'Room Comfort & Amenities', roomNumber: '2847', description: 'Extra hypoallergenic pillows and blankets', status: 'Completed', createdAt: '4:15 PM'},
    {id: 'REQ-4794', categoryId: 'food', categoryTitle: 'Food & Beverage Orders', roomNumber: '2847', description: 'Champagne bottle, 2019 Dom Pérignon', status: 'Completed', createdAt: '2:00 PM'},
  ]);
  const [eventReservations, setEventReservations] = useState<EventReservation[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [parkingReservations, setParkingReservations] = useState<ParkingReservation[]>([
    {id: 'PRK-7821', spot: 'B-12', level: 2, startDate: '2026-08-05', startTime: '2:00 PM', endDate: '2026-08-05', endTime: '8:00 PM', status: 'Active'},
    {id: 'PRK-7845', spot: 'A-05', level: 1, startDate: '2026-08-07', startTime: '10:00 AM', endDate: '2026-08-07', endTime: '6:00 PM', status: 'Upcoming'},
    {id: 'PRK-7798', spot: 'C-22', level: 3, startDate: '2026-08-03', startTime: '9:00 AM', endDate: '2026-08-03', endTime: '5:00 PM', status: 'Completed'},
  ]);

  useEffect(() => {
    const timer = setInterval(() => setGuestCode(randomCode()), 30000);
    return () => clearInterval(timer);
  }, []);

  const createRequest = (payload: {categoryId: string; roomNumber: string; description: string}) => {
    const category = requestCategories.find(item => item.id === payload.categoryId) || requestCategories[0];
    const item: RequestItem = {
      id: randomId('REQ'),
      categoryId: category.id,
      categoryTitle: category.title,
      roomNumber: payload.roomNumber,
      description: payload.description,
      status: 'Submitted',
      createdAt: 'Now',
    };
    setRequests(current => [item, ...current]);
    setTimeout(() => {
      setRequests(current =>
        current.map(request =>
          request.id === item.id ? {...request, status: 'Accepted'} : request,
        ),
      );
    }, 2500);
    return item;
  };

  const reserveEvent = (payload: {eventId: string; guests: number; notes: string; roomNumber: string}) => {
    const reservation: EventReservation = {
      id: randomId('RES'),
      eventId: payload.eventId,
      guestName: 'Ariana Cole',
      roomNumber: payload.roomNumber,
      guests: payload.guests,
      notes: payload.notes,
      status: 'Confirmed',
    };
    setEventReservations(current => [reservation, ...current]);
    return reservation;
  };

  const addToCart = (dishId: string) => {
    setCart(current => {
      const exists = current.find(item => item.dishId === dishId);
      if (exists) {
        return current.map(item =>
          item.dishId === dishId ? {...item, quantity: item.quantity + 1} : item,
        );
      }
      return [...current, {dishId, quantity: 1}];
    });
  };

  const increaseCart = (dishId: string) =>
    setCart(current =>
      current.map(item =>
        item.dishId === dishId ? {...item, quantity: item.quantity + 1} : item,
      ),
    );

  const decreaseCart = (dishId: string) =>
    setCart(current =>
      current
        .map(item =>
          item.dishId === dishId ? {...item, quantity: item.quantity - 1} : item,
        )
        .filter(item => item.quantity > 0),
    );

  const clearCart = () => setCart([]);

  const placeOrder = (payload: {roomNumber: string; notes: string}) => {
    const subtotal = cart.reduce((sum, item) => {
      const dish = dishes.find(entry => entry.id === item.dishId);
      return sum + (dish?.price || 0) * item.quantity;
    }, 0);
    const total = subtotal + subtotal * 0.18 + subtotal * 0.085;
    const order: OrderItem = {
      id: randomId('ORD'),
      roomNumber: payload.roomNumber,
      notes: payload.notes,
      items: cart,
      total,
      estDelivery: '35-45 minutes',
    };
    setLatestOrder(order);
    setCart([]);
    return order;
  };

  const reserveParking = (payload: {spot: string; level: number; startDate: string; startTime: string; endDate: string; endTime: string}) => {
    const item: ParkingReservation = {
      id: randomId('PRK'),
      spot: payload.spot,
      level: payload.level,
      startDate: payload.startDate,
      startTime: payload.startTime,
      endDate: payload.endDate,
      endTime: payload.endTime,
      status: 'Active',
    };
    setParkingReservations(current => [item, ...current]);
    return item;
  };

  const updateParking = (id: string, payload: Partial<ParkingReservation>) => {
    setParkingReservations(current =>
      current.map(item => (item.id === id ? {...item, ...payload} : item)),
    );
  };

  const deleteParking = (id: string) => {
    setParkingReservations(current => current.filter(item => item.id !== id));
  };

  const toggleFavorite = (id: string) => {
    setFavorites(current =>
      current.includes(id) ? current.filter(item => item !== id) : [...current, id],
    );
  };

  const sharePost = async (id: string) => {
    const post = blogPosts.find(item => item.id === id);
    if (!post) {
      return;
    }

    setSharedPostId(id);

    try {
      await Share.share({
        message: `${post.title}\n\n${post.excerpt}`,
        title: post.title,
      });
    } catch {
      setSharedPostId(undefined);
    }
  };

  const value = useMemo(
    () => ({
      guestName: 'Ariana Cole',
      roomNumber: '2847',
      guestCode,
      codeExpanded,
      setCodeExpanded,
      isOnboardingDone,
      finishOnboarding: () => setOnboardingDone(true),
      requests,
      createRequest,
      eventReservations,
      reserveEvent,
      cart,
      addToCart,
      increaseCart,
      decreaseCart,
      clearCart,
      placeOrder,
      latestOrder,
      parkingReservations,
      reserveParking,
      updateParking,
      deleteParking,
      favorites,
      toggleFavorite,
      sharedPostId,
      sharePost,
      catalogs: {requestCategories, events, dishes, blogPosts},
    }),
    [guestCode, codeExpanded, isOnboardingDone, requests, eventReservations, cart, latestOrder, parkingReservations, favorites, sharedPostId],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
