export interface Testimonial {
  id: string
  name: string
  location: string
  role: string
  text: string
  rating: number
  product?: string
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Kumar',
    location: 'Thrissur, Kerala',
    role: 'Poultry Farmer',
    text: 'I bought the Magnum 112 Cabinet Incubator and my hatch rates jumped from 65% to over 85%. The PID controller keeps temperature rock-steady even during Kerala\'s summer heat. Excellent build quality.',
    rating: 5,
    product: 'Magnum 112 Cabinet Incubator',
  },
  {
    id: 't2',
    name: 'Priya Nair',
    location: 'Ernakulam, Kerala',
    role: 'Home Baker & Food Entrepreneur',
    text: 'The 6-Tray Dehydrator has transformed my dried fruit business. Even drying on all trays, no hot spots. The stainless steel is so easy to clean. Worth every rupee.',
    rating: 5,
    product: 'Magnum Pro 6-Tray Food Dehydrator',
  },
  {
    id: 't3',
    name: 'Suresh Pillai',
    location: 'Palakkad, Kerala',
    role: 'Quail Farmer',
    text: 'Started with the Magnum 24 Mini for quail eggs — fantastic for beginners. Now I\'ve upgraded to the 48-egg model. Customer support team in Kochi is very responsive. Will always buy from Magnum.',
    rating: 4,
    product: 'Magnum 24 Mini Egg Incubator',
  },
  {
    id: 't4',
    name: 'Anitha George',
    location: 'Kottayam, Kerala',
    role: 'Backyard Farmer',
    text: 'The nipple drinker system was easy to install and my birds took to it immediately. No more dirty water troughs. Shipping from Kochi was fast — arrived in 2 days.',
    rating: 5,
    product: 'Magnum Nipple Drinker System',
  },
  {
    id: 't5',
    name: 'Mohammed Ashraf',
    location: 'Kozhikode, Kerala',
    role: 'Commercial Poultry Farmer',
    text: 'Ordered 5 sets of the 10 kg feeders for my layer shed. Feed wastage dropped noticeably in the first week. Durable HDPE construction — no rust issues like the old metal feeders.',
    rating: 5,
    product: 'Magnum Auto Poultry Feeder 10 kg',
  },
  {
    id: 't6',
    name: 'Deepa Menon',
    location: 'Trivandrum, Kerala',
    role: 'Herb Grower',
    text: 'I use the 4-tray dehydrator for drying moringa and tulsi. Quiet, efficient, and the results are excellent. Great value for money.',
    rating: 4,
    product: 'Magnum Home 4-Tray Food Dehydrator',
  },
]
