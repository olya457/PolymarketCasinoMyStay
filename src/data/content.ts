import {ImageSourcePropType} from 'react-native';
import {assets} from './assets';

export type RequestCategory = {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  color: string;
};

export type EventItem = {
  id: string;
  title: string;
  description: string;
  dateLabel: string;
  dateISO: string;
  time: string;
  location: string;
  seatsLeft: number;
  tag: string;
  duration: string;
  dressCode: string;
  image: ImageSourcePropType;
};

export type DishItem = {
  id: string;
  category: string;
  title: string;
  description: string;
  price: number;
  prep: string;
  ingredients: string[];
  image: ImageSourcePropType;
};

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  date: string;
  readTime: string;
  image: ImageSourcePropType;
};

export const onboardingSlides = [
  {
    id: 'welcome',
    label: 'WELCOME',
    title: 'Polymarket Casino Hotel',
    description:
      'A sanctuary of luxury and world-class entertainment. Your extraordinary journey begins here.',
    image: assets.onboardingWelcome,
    accent: '#3f98ff',
  },
  {
    id: 'requests',
    label: 'ROOM SERVICES',
    title: 'Every Wish Fulfilled',
    description:
      'Request amenities, housekeeping, laundry, and concierge services from one polished space.',
    image: assets.onboardingRoomService,
    accent: '#3f98ff',
  },
  {
    id: 'events',
    label: 'EVENTS',
    title: 'Curated Experiences',
    description:
      'Live music, rooftop parties, wine tastings, and signature dinners ready to reserve instantly.',
    image: assets.onboardingEvents,
    accent: '#d8a826',
  },
  {
    id: 'dining',
    label: 'ROOM SERVICE',
    title: 'Gourmet At Your Door',
    description:
      'Chef-crafted dishes, detailed menus, and fast room delivery whenever you want to indulge.',
    image: assets.onboardingDining,
    accent: '#3f98ff',
  },
  {
    id: 'smart',
    label: 'SMART HOTEL',
    title: 'Seamless Living',
    description:
      'Reserve valet, navigate smart parking, and access every hotel amenity in one elegant app.',
    image: assets.onboardingSmartHotel,
    accent: '#3f98ff',
  },
];

export const requestCategories: RequestCategory[] = [
  {id: 'comfort', title: 'Room Comfort & Amenities', subtitle: 'Pillows, blankets, toiletries', emoji: '🛏️', color: '#1f6fe5'},
  {id: 'housekeeping', title: 'Housekeeping Services', subtitle: 'Cleaning, turndown, laundry', emoji: '🧹', color: '#20b280'},
  {id: 'food', title: 'Food & Beverage Orders', subtitle: 'Drinks, snacks, minibar refill', emoji: '🍽️', color: '#d8a826'},
  {id: 'laundry', title: 'Laundry & Garment Care', subtitle: 'Pressing, cleaning, delivery', emoji: '🧺', color: '#68a8ff'},
  {id: 'maintenance', title: 'Maintenance & Technical', subtitle: 'Repairs, A/C, TV, WiFi', emoji: '🔧', color: '#8a6cff'},
  {id: 'transport', title: 'Transportation & Concierge', subtitle: 'Taxi, valet, city tours', emoji: '🚗', color: '#0db2c8'},
  {id: 'celebrations', title: 'Special Requests & Celebrations', subtitle: 'Birthdays, anniversaries, gifts', emoji: '🎉', color: '#f18e54'},
];

export const events: EventItem[] = [
  {id: 'evt1', title: 'Live Music Night', description: "Enjoy an unforgettable evening featuring talented live musicians performing jazz, acoustic, and contemporary favorites in the hotel's elegant lounge. Relax with handcrafted cocktails while experiencing a sophisticated atmosphere perfect for couples, friends, and music lovers.", dateLabel: 'Today', dateISO: '2026-08-06', time: '9:00 PM', location: 'Blue Velvet Lounge', seatsLeft: 12, tag: 'Music', duration: '3 hrs', dressCode: 'Smart Elegant', image: assets.eventLiveMusic},
  {id: 'evt2', title: 'Wine & Cocktail Tasting', description: 'Discover an exclusive selection of premium wines and signature cocktails guided by experienced sommeliers and mixologists. Learn about flavor profiles, pairing techniques, and enjoy carefully curated tastings in a refined setting.', dateLabel: 'Aug 7', dateISO: '2026-08-07', time: '6:30 PM', location: 'Private Tasting Room', seatsLeft: 8, tag: 'Tasting', duration: '2 hrs', dressCode: 'Cocktail', image: assets.eventWine},
  {id: 'evt3', title: "Chef's Signature Dinner", description: "Indulge in a luxurious multi-course dining experience created by the hotel's executive chef. Each course highlights seasonal ingredients and gourmet techniques, paired with exceptional service in an intimate fine dining atmosphere.", dateLabel: 'Tomorrow', dateISO: '2026-08-07', time: '7:30 PM', location: 'The Grand Restaurant, Level 3', seatsLeft: 6, tag: 'Dining', duration: '3 hrs', dressCode: 'Formal', image: assets.eventChefDinner},
  {id: 'evt4', title: 'Sunrise Yoga Session', description: 'Start your morning with a peaceful yoga session led by a certified instructor on the rooftop terrace or garden. Enjoy gentle stretching, mindful breathing, and stunning sunrise views to refresh both body and mind.', dateLabel: 'Aug 8', dateISO: '2026-08-08', time: '6:15 AM', location: 'Sky Terrace', seatsLeft: 10, tag: 'Wellness', duration: '1 hr', dressCode: 'Activewear', image: assets.eventYoga},
  {id: 'evt5', title: 'Rooftop Sunset Party', description: 'Celebrate the evening with panoramic sunset views, live DJ performances, premium cocktails, and stylish lounge seating. This exclusive rooftop event offers the perfect atmosphere for relaxation, socializing, and unforgettable memories.', dateLabel: 'Tonight', dateISO: '2026-08-06', time: '8:00 PM', location: 'Sky Terrace, Level 42', seatsLeft: 12, tag: 'Featured', duration: '4 hrs', dressCode: 'Resort Chic', image: assets.eventRooftop},
  {id: 'evt6', title: 'Cooking Masterclass', description: "Join the hotel's professional chefs for an interactive culinary workshop where you'll prepare gourmet dishes using fresh ingredients. Learn professional cooking techniques and enjoy tasting your own creations at the end of the class.", dateLabel: 'Aug 9', dateISO: '2026-08-09', time: '2:00 PM', location: 'Chef Studio Kitchen', seatsLeft: 9, tag: 'Dining', duration: '2.5 hrs', dressCode: 'Casual', image: assets.eventCooking},
  {id: 'evt7', title: 'Movie Under the Stars', description: 'Experience an open-air cinema night under the stars with comfortable seating, cozy blankets, gourmet popcorn, and refreshing beverages. Enjoy a carefully selected film in a unique and relaxing outdoor setting.', dateLabel: 'Aug 10', dateISO: '2026-08-10', time: '8:45 PM', location: 'Garden Cinema Lawn', seatsLeft: 16, tag: 'Entertainment', duration: '2.5 hrs', dressCode: 'Casual', image: assets.eventMovie},
  {id: 'evt8', title: 'Business Networking Evening', description: 'Meet fellow professionals, entrepreneurs, and business travelers during an elegant networking event. Enjoy light refreshments, meaningful conversations, and opportunities to build valuable personal and professional connections.', dateLabel: 'Aug 11', dateISO: '2026-08-11', time: '7:00 PM', location: 'Executive Lounge', seatsLeft: 14, tag: 'Business', duration: '2 hrs', dressCode: 'Business', image: assets.eventBusiness},
  {id: 'evt9', title: 'Family Fun Day', description: 'Spend quality time with the whole family through a day filled with games, creative workshops, outdoor activities, entertainment, and interactive experiences designed for both children and adults.', dateLabel: 'Aug 12', dateISO: '2026-08-12', time: '11:00 AM', location: 'Resort Garden', seatsLeft: 18, tag: 'Family', duration: '5 hrs', dressCode: 'Comfort', image: assets.eventFamily},
  {id: 'evt10', title: 'Seasonal Celebration', description: 'Celebrate the spirit of the season with exclusive themed events featuring festive decorations, live entertainment, seasonal cuisine, signature drinks, and memorable activities specially prepared for hotel guests throughout the year.', dateLabel: 'Aug 13', dateISO: '2026-08-13', time: '7:30 PM', location: 'Grand Ballroom', seatsLeft: 20, tag: 'Celebration', duration: '4 hrs', dressCode: 'Festive Elegant', image: assets.eventSeasonal},
];

export const dishes: DishItem[] = [
  {id: 'dish1', category: "Chef's Selection", title: 'Grilled Atlantic Salmon', description: 'Fresh Atlantic salmon fillet grilled to perfection and served with roasted baby potatoes, seasonal asparagus, and a silky lemon butter sauce.', price: 34, prep: '25 min', ingredients: ['Atlantic salmon', 'asparagus', 'baby potatoes', 'butter', 'lemon', 'garlic', 'parsley'], image: assets.dishSalmon},
  {id: 'dish2', category: "Chef's Selection", title: 'Black Angus Tenderloin', description: 'Premium Black Angus beef tenderloin grilled to your preferred doneness with roasted seasonal vegetables and peppercorn cream sauce.', price: 48, prep: '35 min', ingredients: ['Black Angus beef', 'carrots', 'zucchini', 'mushrooms', 'peppercorn sauce', 'rosemary'], image: assets.dishTenderloin},
  {id: 'dish3', category: "Chef's Selection", title: 'Herb Roasted Chicken Supreme', description: 'Juicy herb-marinated chicken breast roasted until golden and served with creamy mashed potatoes and vegetables.', price: 29, prep: '30 min', ingredients: ['Chicken breast', 'potatoes', 'butter', 'carrots', 'broccoli', 'thyme', 'rosemary'], image: assets.dishChicken},
  {id: 'dish4', category: "Chef's Selection", title: 'Truffle Mushroom Risotto', description: 'Creamy Arborio risotto slowly cooked with wild mushrooms, Parmesan cheese, and black truffle oil.', price: 27, prep: '28 min', ingredients: ['Arborio rice', 'mushrooms', 'Parmesan', 'truffle oil', 'shallots', 'vegetable stock'], image: assets.dishRisotto},
  {id: 'dish5', category: "Chef's Selection", title: 'Seared Sea Bass', description: 'Pan-seared sea bass with crispy skin, saffron rice, citrus beurre blanc sauce, and fresh herbs.', price: 39, prep: '30 min', ingredients: ['Sea bass', 'saffron rice', 'butter', 'lemon', 'white wine', 'herbs'], image: assets.dishSeaBass},
  {id: 'dish6', category: 'Gourmet Classics', title: 'Classic Club Sandwich', description: 'Triple-layer sandwich with grilled chicken breast, crispy bacon, lettuce, tomato, and mayonnaise, served with fries.', price: 18, prep: '15 min', ingredients: ['Toast bread', 'chicken breast', 'bacon', 'lettuce', 'tomato', 'mayonnaise', 'French fries'], image: assets.dishClub},
  {id: 'dish7', category: 'Gourmet Classics', title: 'Margherita Pizza', description: 'Traditional Italian pizza with tomato sauce, fresh mozzarella, basil, and extra virgin olive oil.', price: 20, prep: '20 min', ingredients: ['Pizza dough', 'tomato sauce', 'mozzarella', 'basil', 'olive oil'], image: assets.dishPizza},
  {id: 'dish8', category: 'Gourmet Classics', title: 'Beef Cheeseburger Deluxe', description: 'Grilled Angus beef burger with cheddar cheese, caramelized onions, lettuce, tomato, and signature sauce.', price: 24, prep: '22 min', ingredients: ['Angus beef', 'burger bun', 'cheddar', 'lettuce', 'tomato', 'onion', 'pickles', 'fries'], image: assets.dishBurger},
  {id: 'dish9', category: 'Gourmet Classics', title: 'Chicken Alfredo Pasta', description: 'Fresh fettuccine pasta in creamy Parmesan Alfredo sauce with grilled chicken breast.', price: 23, prep: '20 min', ingredients: ['Fettuccine', 'chicken breast', 'cream', 'Parmesan', 'butter', 'garlic', 'parsley'], image: assets.dishPasta},
  {id: 'dish10', category: 'Gourmet Classics', title: 'Caesar Salad with Grilled Chicken', description: 'Crisp romaine lettuce tossed in Caesar dressing with grilled chicken, croutons, and shaved Parmesan.', price: 19, prep: '15 min', ingredients: ['Romaine lettuce', 'grilled chicken', 'Parmesan', 'croutons', 'Caesar dressing'], image: assets.dishSalad},
  {id: 'dish11', category: 'Sweet Indulgence', title: 'Chocolate Lava Cake', description: 'Warm chocolate cake with a rich molten center, vanilla ice cream, and fresh berries.', price: 12, prep: '15 min', ingredients: ['Dark chocolate', 'butter', 'eggs', 'flour', 'vanilla ice cream', 'berries'], image: assets.dessertLava},
  {id: 'dish12', category: 'Sweet Indulgence', title: 'New York Cheesecake', description: 'Smooth and creamy New York-style cheesecake on a buttery biscuit base with berry compote.', price: 11, prep: '10 min', ingredients: ['Cream cheese', 'biscuits', 'butter', 'eggs', 'berries', 'mint'], image: assets.dessertCheesecake},
  {id: 'dish13', category: 'Sweet Indulgence', title: 'Tiramisu Classico', description: 'Authentic Italian tiramisu layered with espresso-soaked ladyfingers and mascarpone cream.', price: 13, prep: '10 min', ingredients: ['Mascarpone', 'ladyfingers', 'espresso', 'cocoa powder', 'eggs', 'sugar'], image: assets.dessertTiramisu},
  {id: 'dish14', category: 'Sweet Indulgence', title: 'Seasonal Fruit Pavlova', description: 'Crisp meringue shell filled with whipped cream and topped with fresh seasonal fruits.', price: 14, prep: '12 min', ingredients: ['Meringue', 'whipped cream', 'strawberries', 'kiwi', 'blueberries', 'berry sauce'], image: assets.dessertPavlova},
  {id: 'dish15', category: 'Sweet Indulgence', title: 'Belgian Waffles', description: 'Freshly baked Belgian waffles served warm with maple syrup, whipped cream, and berries.', price: 15, prep: '18 min', ingredients: ['Waffle batter', 'maple syrup', 'whipped cream', 'strawberries', 'blueberries', 'powdered sugar'], image: assets.dessertWaffles},
];

const articleBody =
  'Executive Chef Marco Bellucci has spent thirty years perfecting the art of the plate. Born in Naples and trained in Lyon, his culinary philosophy is a seamless marriage of classical French precision and the bold, sun-drenched ingredients of Southern Italy. "The secret," he tells us over espresso in his immaculate kitchen, "is always to let the ingredient speak." His A5 Wagyu Tenderloin served with black truffle jus and bone marrow has become the most requested dish in the hotel’s history. This season, Chef Marco introduces his new seven-course tasting menu: an intimate journey through flavors that change monthly with the seasons. Each course is paired with a wine selected by our resident sommelier, creating an evening that is as much performance as meal.';

export const blogPosts: BlogPost[] = [
  {id: 'blog1', title: 'Polymarket Casino Hotel Opens New Rooftop Sky Bar', excerpt: 'The city’s newest skyline destination blends live music, craft cocktails, and panoramic sunset views.', body: 'The hotel has unveiled its rooftop sky bar, a glamorous new venue with curated cocktails, lounge seating, and nightly entertainment. Guests can enjoy sunset sessions, private table service, and weekly themed events overlooking the city lights.', category: 'Hotel News', date: 'Aug 4, 2026', readTime: '4 min read', image: assets.blogFeatured},
  {id: 'blog2', title: "Inside Chef Marco's Michelin-Star Kitchen", excerpt: 'Executive Chef Marco Bellucci walks us through his philosophy on fine dining.', body: articleBody, category: 'Dining', date: 'Aug 2, 2026', readTime: '6 min read', image: assets.blogDining},
  {id: 'blog3', title: 'Wellness Rituals For A Better Stay', excerpt: 'How the spa, sleep menu, and in-room rituals support a restorative luxury experience.', body: 'From guided sunrise stretches to evening aromatherapy turn-down service, the resort’s wellness program is designed for deep restoration. Guests can build a personalized ritual with spa therapies, hydrotherapy circuits, and curated sleep amenities.', category: 'Wellness', date: 'Aug 1, 2026', readTime: '5 min read', image: assets.blogWellness},
  {id: 'blog4', title: 'Five Local Attractions Worth Discovering', excerpt: 'A concierge-curated route through signature shopping, dining, and cultural destinations nearby.', body: 'Beyond the resort, guests can explore boutique shopping, waterfront dining, architecture tours, and art venues just minutes away. The concierge team recommends early evening departures for the best atmosphere and private transfer convenience.', category: 'Local Attractions', date: 'Jul 30, 2026', readTime: '5 min read', image: assets.blogAttractions},
  {id: 'blog5', title: 'This Week At The Hotel', excerpt: 'A look at featured events, dining highlights, and special experiences available to guests.', body: 'This week’s spotlight includes rooftop sunset parties, chef’s tasting dinners, specialty cocktails, and exclusive lounge access packages. The app keeps every feature one tap away, including requests, reservations, and live service updates.', category: 'Hotel News', date: 'Aug 5, 2026', readTime: '3 min read', image: assets.blogNews},
];
