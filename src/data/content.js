/* Edit this file for each client: details, schedule, coaches and prices. */

export const SITE = {
  name: 'Ironworks Strength Club',
  short: 'Ironworks',
  email: 'hello@ironworksclub.com',
  phone: '+1 (555) 014-2290',
  address: '24 Foundry Lane, Downtown',
  hours: ['Mon – Fri: 5:30 am – 10:30 pm', 'Sat – Sun: 7:00 am – 8:00 pm'],
  developer: 'Mohammad Faizaan Alam',
  // Optional: paste a gym photo URL (or put a file in /public and use '/hero.jpg') to show it behind the hero
  heroImage: '',
  year: 2026,
};

export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// [time, class, coach, level]
export const SCHEDULE = {
  Monday:    [['6:30 am','Barbell Basics','Marcus','Beginner'],['12:15 pm','Lunch Hour HIIT','Priya','All levels'],['6:00 pm','Strength Lab','Marcus','Intermediate'],['7:30 pm','Mobility Reset','Elena','All levels']],
  Tuesday:   [['6:00 am','Spin & Sweat','Priya','All levels'],['5:45 pm','Kettlebell Circuit','Dan','Intermediate'],['7:15 pm','Boxing Fitness','Dan','All levels']],
  Wednesday: [['6:30 am','Strength Lab','Marcus','Intermediate'],['12:15 pm','Lunch Hour HIIT','Priya','All levels'],['6:00 pm','Yoga Flow','Elena','Beginner']],
  Thursday:  [['6:00 am','Spin & Sweat','Priya','All levels'],['5:45 pm','Kettlebell Circuit','Dan','Intermediate'],['7:15 pm','Barbell Basics','Marcus','Beginner']],
  Friday:    [['6:30 am','Boxing Fitness','Dan','All levels'],['12:15 pm','Lunch Hour HIIT','Priya','All levels'],['5:30 pm','Friday Full Body','Marcus','All levels']],
  Saturday:  [['8:00 am','Weekend Warriors','Dan','Intermediate'],['9:30 am','Yoga Flow','Elena','All levels'],['11:00 am','Open Gym Coaching','Marcus','All levels']],
  Sunday:    [['9:00 am','Mobility Reset','Elena','All levels'],['10:30 am','Easy Spin','Priya','Beginner']],
};

export const PROGRAMS = [
  ['Strength training','Learn the big lifts with a coach watching your form. We build your plan around your numbers, not a poster on the wall.','Best for: new lifters and returning lifters'],
  ['Conditioning classes','HIIT, kettlebells, boxing and spin. Forty-five minutes, a full sweat, and nobody gets left behind.','Best for: fat loss and stamina'],
  ['Personal coaching','One-to-one sessions with a regular coach who tracks your progress and changes the plan when life gets in the way.','Best for: specific goals or injuries'],
  ['Mobility & recovery','Yoga and stretching sessions that keep your joints happy so you can keep training for years.','Best for: desk workers and heavy lifters'],
];

export const COACHES = [
  ['Marcus Reyes','Head coach','Ten years coaching powerlifting and general strength. Patient with beginners, honest with everyone.'],
  ['Priya Nair','Conditioning coach','Former club runner who runs our HIIT and spin classes. Loud playlists, kind corrections.'],
  ['Dan Whitaker','Boxing & kettlebells','Amateur boxer turned coach. Teaches technique first and speed later.'],
  ['Elena Voss','Yoga & mobility','Helps lifters move better and helps everyone else switch off after work.'],
];

export const PLANS = [
  { name: 'Starter', monthly: 29, blurb: 'Gym floor access for people who know what they’re doing.', perks: ['Open gym, 5:30 am to close','Locker and shower access','One free coach check-in'] },
  { name: 'Club', monthly: 49, blurb: 'Everything in Starter plus every class on the timetable.', perks: ['Unlimited group classes','Monthly progress review','Bring a friend once a month'], best: true },
  { name: 'Coached', monthly: 99, blurb: 'The Club plan with a personal coach on your side.', perks: ['4 one-to-one sessions each month','Custom training plan','Nutrition basics guide'] },
];

export const STORIES = [
  ['I walked in not knowing how to hold a barbell. Marcus fixed my squat in two sessions and I’ve not missed a Monday since.','Sara M., member for 14 months'],
  ['The 6 am spin class is the best part of my day. Small groups and coaches who actually know your name.','Tom B., member for 8 months'],
  ['I tried three big gyms before this one. Here I get a plan, a person to ask, and no sales pitch every time I visit.','Aisha K., member for 2 years'],
];

export const MARQUEE = ['Strength', 'HIIT', 'Boxing', 'Spin', 'Yoga', 'Mobility', 'Coaching'];

export const STATS = [
  ['1,200+', 'Active members'],
  ['4', 'Full-time coaches'],
  ['32', 'Classes every week'],
  ['5:30 am', 'Doors open on weekdays'],
];
