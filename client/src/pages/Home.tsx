import { motion } from 'framer-motion';
import { ArrowRight, Star, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import FeedbackSection from '../components/FeedbackSection';
import { useEffect, useState } from 'react';

const Home = () => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  return (
    <div className="flex flex-col min-h-[calc(100vh-5rem)]">
      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden min-h-[80vh]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/80 to-slate-900 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Luxury Hotel" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {user && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-4 inline-block px-4 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm font-medium border border-blue-500/20"
              >
                Welcome back, {user.email.split('@')[0]}!
              </motion.div>
            )}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              Experience Luxury in <span className="text-gradient">Delhi</span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto font-light">
              Welcome to Aura Delhi. Immerse yourself in a world of elegance, exceptional dining, and unforgettable events.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/rooms"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center gap-2"
              >
                Book Your Stay <ArrowRight size={20} />
              </Link>
              <Link 
                to="/events"
                className="px-8 py-4 glass-button rounded-full font-medium hover:bg-white/10 transition-all text-white"
              >
                Explore Events
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Luxurious Rooms",
              desc: "From single seaters to ultra-luxury deluxe suites tailored for your comfort.",
              icon: <Star className="text-yellow-400 mb-4" size={32} />
            },
            {
              title: "Prime Location",
              desc: "Located in the heart of New Delhi, connecting you to the soul of India.",
              icon: <MapPin className="text-blue-400 mb-4" size={32} />
            },
            {
              title: "World-Class Dining",
              desc: "Authentic Indian cuisine and international delicacies at our premium restaurant.",
              icon: <Star className="text-pink-400 mb-4" size={32} />
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glassmorphism p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300"
            >
              {feature.icon}
              <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
      <FeedbackSection />
    </div>
  );
};

export default Home;
