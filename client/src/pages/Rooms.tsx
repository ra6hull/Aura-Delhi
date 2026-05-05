import { useState } from 'react';
import { motion } from 'framer-motion';

const Rooms = () => {
  const rooms = [
    { id: 1, name: 'Deluxe Suite', price: 12500, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800', features: ['King Bed', 'City View', 'Wifi'] },
    { id: 2, name: 'Executive Suite', price: 18500, image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800', features: ['Mini Bar', 'Private Lounge', 'Butler'] },
    { id: 3, name: 'Royal Penthouse', price: 45000, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800', features: ['Private Pool', '360 View', 'Chef'] },
    { id: 4, name: 'Double Deluxe', price: 6500, image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800', features: ['Twin Beds', 'Garden View', 'Wifi'] },
    { id: 5, name: 'Studio Room', price: 8000, image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800', features: ['Kitchenette', 'Workspace', 'Wifi'] },
    { id: 6, name: 'Single Seater', price: 3500, image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=800', features: ['Single Bed', 'Desk', 'Wifi'] },
    { id: 7, name: 'Presidential Suite', price: 55000, image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800', features: ['Bulletproof Windows', 'Sauna', 'Gym'] },
    { id: 8, name: 'Ocean View Suite', price: 25000, image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800', features: ['Balcony', 'Sea Facing', 'Breakfast'] },
    { id: 9, name: 'Family Room', price: 15000, image: 'https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?auto=format&fit=crop&w=800', features: ['Interconnected', 'Kid Friendly'] },
    { id: 10, name: 'Honeymoon Suite', price: 20000, image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800', features: ['Jacuzzi', 'Champagne', 'Decor'] },
    { id: 11, name: 'Business Suite', price: 14000, image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800', features: ['Meeting Area', 'Ergonomic Chair'] },
    { id: 12, name: 'Economy Twin', price: 4500, image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800', features: ['Two Single Beds', 'AC', 'Wifi'] },
    { id: 13, name: 'Vintage Room', price: 9000, image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800', features: ['Antique Furniture', 'Fireplace'] },
    { id: 14, name: 'Garden Bungalow', price: 30000, image: 'https://images.unsplash.com/photo-1512918766671-560012173b51?auto=format&fit=crop&w=800', features: ['Private Entry', 'Private Garden'] },
    { id: 15, name: 'Penthouse Junior', price: 35000, image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800', features: ['Sky View', 'Luxury Bath'] },
  ];

  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [checkoutDate, setCheckoutDate] = useState('');
  const [checkoutTime, setCheckoutTime] = useState('');
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleBookNow = async (room: any) => {
    if (!user) {
      alert('Please Login/Signup to book a room!');
      return;
    }

    if (!bookingDate || !bookingTime || !checkoutDate || !checkoutTime) {
      alert('Please select both Check-in and Check-out Date/Time.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:5001/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          item: room.name,
          price: room.price,
          date: `${bookingDate} at ${bookingTime}`,
          checkoutDate: `${checkoutDate} at ${checkoutTime}`,
          email: user.email
        }),
      });

      const result = await response.json();

      if (response.ok) {
        const receiptWindow = window.open('', '_blank');
        if (receiptWindow) {
          receiptWindow.document.write(`
            <html>
              <head>
                <title>Booking Confirmation - Aura Delhi</title>
                <style>
                  body { font-family: sans-serif; background: #0f172a; color: white; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
                  .card { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(10px); padding: 40px; border-radius: 24px; border: 1px solid rgba(255, 255, 255, 0.1); width: 400px; text-align: center; }
                  h1 { color: #60a5fa; }
                  .detail { display: flex; justify-content: space-between; margin-bottom: 16px; border-bottom: 1px solid rgba(255,255,255,0.1); }
                  .success { background: #22c55e; color: white; padding: 4px 12px; border-radius: 99px; display: inline-block; margin-bottom: 20px; }
                </style>
              </head>
              <body>
                <div class="card">
                  <div class="success">SUCCESSFULLY BOOKED</div>
                  <h1>Aura Delhi</h1>
                  <div class="detail"><span>Email</span><span>${user.email}</span></div>
                  <div class="detail"><span>Room</span><span>${room.name}</span></div>
                  <div class="detail"><span>Check-in</span><span>${bookingDate} @ ${bookingTime}</span></div>
                  <div class="detail"><span>Check-out</span><span>${checkoutDate} @ ${checkoutTime}</span></div>
                  <div class="detail"><span>Total</span><span>₹${room.price}</span></div>
                </div>
              </body>
            </html>
          `);
        }
        alert(`Success! ${result.message}`);
        setBookingDate(''); setBookingTime(''); setCheckoutDate(''); setCheckoutTime('');
      } else {
        alert(`Booking Failed: ${result.error || 'Room already booked for this time.'}`);
      }
    } catch (error) {
      alert('Failed to connect to server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Luxury Accommodations</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">Experience world-class comfort with our curated selection of 15 premium suites.</p>
      </motion.div>

      <div className="glassmorphism p-8 rounded-3xl mb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-blue-400">CHECK-IN DATE</label>
          <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-blue-400">ARRIVAL TIME</label>
          <input type="time" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white" value={bookingTime} onChange={(e) => setBookingTime(e.target.value)} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-purple-400">CHECK-OUT DATE</label>
          <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white" value={checkoutDate} onChange={(e) => setCheckoutDate(e.target.value)} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-purple-400">DEPARTURE TIME</label>
          <input type="time" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white" value={checkoutTime} onChange={(e) => setCheckoutTime(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {rooms.map((room) => (
          <motion.div key={room.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} className="glassmorphism rounded-3xl overflow-hidden flex flex-col group">
            <div className="relative h-64 overflow-hidden">
              <img src={room.image} alt={room.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
              <div className="absolute top-4 right-4 bg-blue-600 px-4 py-1 rounded-full text-sm font-bold">₹{room.price}/night</div>
            </div>
            <div className="p-8 flex flex-col flex-1">
              <h3 className="text-2xl font-bold mb-4">{room.name}</h3>
              <ul className="space-y-2 mb-8 flex-1">
                {room.features.map((f, i) => <li key={i} className="text-slate-400 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />{f}</li>)}
              </ul>
              <button onClick={() => handleBookNow(room)} disabled={loading} className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-blue-600 hover:text-white transition-all disabled:opacity-50">
                {loading ? 'Processing...' : 'Book Now'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Rooms;
