import { motion } from 'framer-motion';
import { Users, PartyPopper, Clock, Music, Camera, Mic, Coffee, Briefcase, Heart, Star, Sparkles, Utensils, GlassWater, Trophy, ShieldCheck } from 'lucide-react';

const Events = () => {
  const events = [
    { id: 1, title: 'Marriage Hall', desc: 'Grand space for up to 1000 guests.', icon: <Heart className="text-pink-500" />, image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800', price: '₹2,00,000/day' },
    { id: 2, title: 'Corporate Hall', desc: 'Professional setting with AV systems.', icon: <Briefcase className="text-blue-500" />, image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=800', price: '₹50,000/day' },
    { id: 3, title: 'Birthday Room', desc: 'Vibrant space for private parties.', icon: <PartyPopper className="text-yellow-500" />, image: 'https://images.unsplash.com/photo-1530103862676-de8892407d3fa?auto=format&fit=crop&w=800', price: '₹15,000/event' },
    { id: 4, title: 'Poolside Party', desc: 'Outdoor luxury by the water.', icon: <GlassWater className="text-cyan-400" />, image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=800', price: '₹1,00,000/night' },
    { id: 5, title: 'VIP Lounge', desc: 'Exclusive space for high-end guests.', icon: <Star className="text-amber-400" />, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800', price: '₹5,000/hour' },
    { id: 6, title: 'Conference Room', desc: 'Focused environment for board meetings.', icon: <Users className="text-emerald-500" />, image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800', price: '₹25,000/day' },
    { id: 7, title: 'Music Studio', desc: 'Soundproof room for recordings.', icon: <Music className="text-purple-500" />, image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800', price: '₹2,000/hour' },
    { id: 8, title: 'Photo Studio', desc: 'Professional lighting and backdrops.', icon: <Camera className="text-rose-500" />, image: 'https://images.unsplash.com/photo-1520390138845-fd2d229dd553?auto=format&fit=crop&w=800', price: '₹3,000/hour' },
    { id: 9, title: 'Podium Stage', desc: 'Perfect for seminars and speeches.', icon: <Mic className="text-indigo-500" />, image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800', price: '₹40,000/event' },
    { id: 10, title: 'Café Corner', desc: 'Relaxed space for casual meetups.', icon: <Coffee className="text-orange-500" />, image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800', price: '₹500/guest' },
    { id: 11, title: 'Engagement Garden', desc: 'Beautiful outdoor garden venue.', icon: <Sparkles className="text-pink-300" />, image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800', price: '₹1,50,000/day' },
    { id: 12, title: 'Dining Banquet', desc: 'Ideal for large dinner parties.', icon: <Utensils className="text-orange-400" />, image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800', price: '₹1,20,000/day' },
    { id: 13, title: 'Award Ceremony Hall', desc: 'Equipped with trophies and stages.', icon: <Trophy className="text-yellow-600" />, image: 'https://images.unsplash.com/photo-1505373633562-b13224713a0a?auto=format&fit=crop&w=800', price: '₹80,000/event' },
    { id: 14, title: 'Safe Zone Room', desc: 'Highly secured meeting area.', icon: <ShieldCheck className="text-slate-400" />, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800', price: '₹10,000/hour' },
    { id: 15, title: 'Zen Yoga Hall', desc: 'Peaceful space for wellness events.', icon: <Sparkles className="text-teal-400" />, image: 'https://images.unsplash.com/photo-1545208393-596c726ad9ee?auto=format&fit=crop&w=800', price: '₹2,000/hour' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Event Spaces</h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">Choose from our 15 premium venues for your special occasions.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <motion.div key={event.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glassmorphism rounded-3xl overflow-hidden group">
            <div className="h-48 overflow-hidden relative">
              <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-4 left-4 p-2 bg-black/50 backdrop-blur-md rounded-xl">{event.icon}</div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
              <p className="text-slate-400 mb-4">{event.desc}</p>
              <div className="flex justify-between items-center border-t border-white/10 pt-4">
                <span className="text-blue-400 font-bold">{event.price}</span>
                <button className="px-4 py-2 bg-white/5 hover:bg-blue-600 rounded-lg text-sm transition-all">Check Availability</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Events;
