import { Venue, Event, Gear, ForumPost } from '../types';

export const venues: Venue[] = [
  {
    id: 'v1',
    name: 'Deccan Gymkhana Sports Complex',
    image: 'https://images.pexels.com/photos/2277981/pexels-photo-2277981.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sports: ['Basketball', 'Volleyball', 'Badminton'],
    address: 'Deccan Gymkhana, Pune 411004',
    location: {
      lat: 18.5288,
      lng: 73.8401,
    },
    price: 45,
    rating: 4.5,
    reviews: [
      {
        userId: 'user2',
        rating: 4,
        comment: 'Great courts and facilities!'
      },
      {
        userId: 'user3',
        rating: 5,
        comment: 'Excellent place, highly recommend!'
      }
    ],
    availableTimes: ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM'],
  },
  {
    id: 'v2',
    name: 'Poona Club Tennis Courts',
    image: 'https://images.pexels.com/photos/1619860/pexels-photo-1619860.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sports: ['Tennis'],
    address: '6, Bund Garden Road, Pune 411001',
    location: {
      lat: 18.5311,
      lng: 73.8761,
    },
    price: 60,
    rating: 4.7,
    reviews: [
      {
        userId: 'user1',
        rating: 5,
        comment: 'Professional grade courts!'
      },
      {
        userId: 'user4',
        rating: 4,
        comment: 'Great facilities but a bit pricey.'
      }
    ],
    availableTimes: ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM'],
  },
  {
    id: 'v3',
    name: 'Balewadi Sports Complex Football Fields',
    image: 'https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sports: ['Football'],
    address: 'Mahalunge, Balewadi, Pune 411045',
    location: {
      lat: 18.5889,
      lng: 73.7793,
    },
    price: 80,
    rating: 4.2,
    reviews: [
      {
        userId: 'user3',
        rating: 4,
        comment: 'Well maintained fields!'
      },
      {
        userId: 'user5',
        rating: 5,
        comment: 'Perfect for team practice sessions.'
      }
    ],
    availableTimes: ['9:00 AM', '12:00 PM', '3:00 PM', '6:00 PM'],
  },
  {
    id: 'v4',
    name: 'Shree Shiv Chhatrapati Sports Complex',
    image: 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sports: ['Basketball'],
    address: 'Mhalunge-Balewadi Road, Pune 411045',
    location: {
      lat: 18.5834,
      lng: 73.7758,
    },
    price: 35,
    rating: 4.0,
    reviews: [
      {
        userId: 'user1',
        rating: 4,
        comment: 'Good courts for pickup games.'
      },
      {
        userId: 'user2',
        rating: 4,
        comment: 'Nice atmosphere but could use better lighting.'
      }
    ],
    availableTimes: ['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'],
  },
  {
    id: 'v5',
    name: 'Tilak Tank Swimming Centre',
    image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sports: ['Swimming', 'Water Polo'],
    address: 'Tilak Road, Sadashiv Peth, Pune 411030',
    location: {
      lat: 18.5131,
      lng: 73.8502,
    },
    price: 55,
    rating: 4.9,
    reviews: [
      {
        userId: 'user2',
        rating: 5,
        comment: 'Olympic-sized pool with professional facilities!'
      },
      {
        userId: 'user4',
        rating: 5,
        comment: 'Best swimming facility in the city!'
      }
    ],
    availableTimes: ['6:00 AM', '9:00 AM', '12:00 PM', '3:00 PM', '6:00 PM', '9:00 PM'],
  },
  {
    id: 'v6',
    name: 'Fergusson College Climbing Wall',
    image: 'https://images.pexels.com/photos/691668/pexels-photo-691668.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sports: ['Rock Climbing', 'Bouldering'],
    address: 'Fergusson College Road, Shivajinagar, Pune 411004',
    location: {
      lat: 18.5236,
      lng: 73.8478,
    },
    price: 40,
    rating: 4.7,
    reviews: [
      {
        userId: 'user1',
        rating: 5,
        comment: 'Amazing climbing walls and routes!'
      },
      {
        userId: 'user3',
        rating: 4,
        comment: 'Great for both beginners and experts.'
      }
    ],
    availableTimes: ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM'],
  }
];

export const gear: Gear[] = [
  {
    id: 'g1',
    name: 'Professional Basketball',
    sport: 'Basketball',
    image: 'https://images.pexels.com/photos/945471/pexels-photo-945471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 25,
    description: 'Official size and weight professional basketball, perfect for indoor and outdoor play.',
    rating: 4.8,
    available: true,
  },
  {
    id: 'g2',
    name: 'Tennis Racket Pro',
    sport: 'Tennis',
    image: 'https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 15,
    description: 'Lightweight professional tennis racket with excellent balance and power.',
    rating: 4.6,
    available: true,
  },
  {
    id: 'g3',
    name: 'Football Premium',
    sport: 'Football',
    image: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 20,
    description: 'Premium quality football used in professional matches.',
    rating: 4.7,
    available: true,
  },
  {
    id: 'g4',
    name: 'Volleyball Pro Series',
    sport: 'Volleyball',
    image: 'https://images.pexels.com/photos/1308713/pexels-photo-1308713.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 18,
    description: 'Professional indoor volleyball with soft touch and consistent performance.',
    rating: 4.5,
    available: true,
  },
  {
    id: 'g5',
    name: 'Badminton Set Complete',
    sport: 'Badminton',
    image: 'https://images.pexels.com/photos/6755306/pexels-photo-6755306.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 30,
    description: 'Complete badminton set with 2 rackets, shuttlecocks, and portable net.',
    rating: 4.3,
    available: true,
  },
  {
    id: 'g6',
    name: 'Professional Swimming Goggles',
    sport: 'Swimming',
    image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 35,
    description: 'Anti-fog swimming goggles with UV protection and adjustable straps.',
    rating: 4.6,
    available: true,
  },
  {
    id: 'g7',
    name: 'Rock Climbing Harness',
    sport: 'Rock Climbing',
    image: 'https://images.pexels.com/photos/691668/pexels-photo-691668.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 45,
    description: 'Professional-grade climbing harness with multiple gear loops and padded waist belt.',
    rating: 4.8,
    available: true,
  },
  {
    id: 'g8',
    name: 'Water Polo Ball',
    sport: 'Water Polo',
    image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 30,
    description: 'Official size water polo ball with excellent grip and durability.',
    rating: 4.7,
    available: true,
  }
];

export const events: Event[] = [
  {
    id: 'e1',
    name: 'Downtown Basketball Tournament',
    sport: 'Basketball',
    image: 'https://images.pexels.com/photos/3755440/pexels-photo-3755440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    date: '2025-06-15',
    time: '10:00 AM',
    location: {
      name: 'Deccan Gymkhana Sports Complex',
      address: 'Deccan Gymkhana, Pune 411004',
      lat: 18.5288,
      lng: 73.8401,
    },
    maxParticipants: 40,
    participants: ['user1', 'user2', 'user3'],
    description: 'Annual downtown basketball tournament with prizes for winning teams. All skill levels welcome!',
    organizer: 'user4',
    rating: 4.8,
    reviews: [
      {
        userId: 'user1',
        rating: 5,
        comment: 'Very well organized tournament!'
      },
      {
        userId: 'user2',
        rating: 4,
        comment: 'Great competition and atmosphere.'
      }
    ],
    status: 'upcoming',
    currentParticipants: 3,
    skillLevel: 'All Levels',
    price: 25,
    venueId: 'v1'
  },
  {
    id: 'e2',
    name: 'Riverside Tennis Open',
    sport: 'Tennis',
    image: 'https://images.pexels.com/photos/8224057/pexels-photo-8224057.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    date: '2025-07-10',
    time: '9:00 AM',
    location: {
      name: 'Poona Club Tennis Courts',
      address: '6, Bund Garden Road, Pune 411001',
      lat: 18.5311,
      lng: 73.8761,
    },
    maxParticipants: 32,
    participants: ['user4', 'user5'],
    description: 'Open tennis tournament for all skill levels. Single elimination format with consolation bracket.',
    organizer: 'user3',
    rating: 4.6,
    reviews: [
      {
        userId: 'user4',
        rating: 5,
        comment: 'Professional level organization!'
      },
      {
        userId: 'user5',
        rating: 4,
        comment: 'Fair matchups and good courts.'
      }
    ],
    status: 'upcoming',
    currentParticipants: 2,
    skillLevel: 'Intermediate',
    price: 35,
    venueId: 'v2'
  },
  {
    id: 'e3',
    name: 'Saturday Football League',
    sport: 'Football',
    image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    date: '2025-06-05',
    time: '4:00 PM',
    location: {
      name: 'Balewadi Sports Complex Football Fields',
      address: 'Mahalunge, Balewadi, Pune 411045',
      lat: 18.5889,
      lng: 73.7793,
    },
    maxParticipants: 44,
    participants: ['user1', 'user3', 'user5'],
    description: 'Weekly football league with 4 teams. Join individually or as a group. All skill levels welcome!',
    organizer: 'user2',
    rating: 4.5,
    reviews: [
      {
        userId: 'user1',
        rating: 4,
        comment: 'Fun atmosphere and well balanced teams.'
      },
      {
        userId: 'user3',
        rating: 5,
        comment: 'Great way to meet other players!'
      }
    ],
    status: 'upcoming',
    currentParticipants: 3,
    skillLevel: 'All Levels',
    price: 20,
    venueId: 'v3'
  },
];

export const forumPosts: ForumPost[] = [
  {
    id: 'p1',
    userId: 'user1',
    title: 'Best basketball shoes for outdoor courts?',
    content: 'I\'ve been playing on outdoor courts a lot lately and my shoes are wearing out quickly. Any recommendations for durable basketball shoes that work well on concrete?',
    category: 'Basketball',
    date: '2025-05-10',
    likes: 12,
    comments: [
      {
        userId: 'user2',
        content: 'I\'ve had good experiences with Nike Lebron series for outdoor play. They have good durability.',
        date: '2025-05-10',
      },
      {
        userId: 'user3',
        content: 'Under Armour Curry shoes are also great for outdoor courts. The traction holds up well.',
        date: '2025-05-11',
      },
    ],
  },
  {
    id: 'p2',
    userId: 'user4',
    title: 'Tennis elbow recovery tips',
    content: 'I\'ve been dealing with tennis elbow for a few weeks now. Has anyone found effective ways to recover faster while still being able to play occasionally?',
    category: 'Tennis',
    date: '2025-05-15',
    likes: 8,
    comments: [
      {
        userId: 'user5',
        content: 'I found that wearing a brace during play and icing after sessions helped me recover.',
        date: '2025-05-15',
      },
      {
        userId: 'user1',
        content: 'Physical therapy exercises really helped me. Focus on wrist and forearm strengthening.',
        date: '2025-05-16',
      },
    ],
  },
  {
    id: 'p3',
    userId: 'user3',
    title: 'Local pickup football games',
    content: 'New to the area and looking for regular pickup football games. Any recommendations for parks or facilities where people meet up regularly?',
    category: 'Football',
    date: '2025-05-18',
    likes: 15,
    comments: [
      {
        userId: 'user2',
        content: 'Balewadi Sports Complex has games every Saturday morning around 9am. Very friendly group!',
        date: '2025-05-18',
      },
      {
        userId: 'user5',
        content: 'Deccan Gymkhana Sports Complex has indoor pickup games on Tuesday and Thursday evenings.',
        date: '2025-05-19',
      },
    ],
  },
];