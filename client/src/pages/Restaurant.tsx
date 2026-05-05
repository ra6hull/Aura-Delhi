import { motion } from 'framer-motion';

const Restaurant = () => {
  const categories = [
    {
      name: 'Starters',
      items: [
        { name: 'Paneer Tikka', price: 450, desc: 'Grilled cottage cheese with spices' },
        { name: 'Chicken 65', price: 550, desc: 'Spicy deep-fried chicken' },
        { name: 'Crispy Corn', price: 350, desc: 'Golden fried sweet corn with herbs' },
        { name: 'Veg Spring Rolls', price: 380, desc: 'Crunchy rolls with fresh vegetables' },
        { name: 'Hara Bhara Kabab', price: 420, desc: 'Spinach and pea patties' },
        { name: 'Chilli Chicken', price: 580, desc: 'Indo-Chinese style spicy chicken' },
        { name: 'Dahi Ke Sholay', price: 480, desc: 'Crunchy bread rolls with yogurt' },
        { name: 'Fish Amritsari', price: 650, desc: 'Deep fried fish with carom seeds' },
        { name: 'Honey Chilli Potato', price: 390, desc: 'Crispy potatoes in honey sauce' },
        { name: 'Mushroom Duplex', price: 520, desc: 'Cheese stuffed mushroom caps' },
        { name: 'Veg Manchurian', price: 400, desc: 'Deep fried veg balls in spicy gravy' },
        { name: 'Tandoori Soya Chaap', price: 460, desc: 'Soy chunks marinated in yogurt' },
        { name: 'Prawns Tempura', price: 850, desc: 'Japanese style crispy prawns' },
        { name: 'Chicken Seekh Kabab', price: 590, desc: 'Minced chicken skewers' },
        { name: 'Garlic Butter Prawns', price: 890, desc: 'Prawns tossed in garlic butter' },
      ]
    },
    {
      name: 'Veg Main Course',
      items: [
        { name: 'Dal Makhani', price: 480, desc: 'Slow-cooked black lentils with cream' },
        { name: 'Shahi Paneer', price: 520, desc: 'Cottage cheese in rich tomato gravy' },
        { name: 'Mix Veg Curry', price: 420, desc: 'Seasonal vegetables in aromatic spices' },
        { name: 'Malai Kofta', price: 540, desc: 'Cheese dumplings in creamy cashew gravy' },
        { name: 'Palak Paneer', price: 490, desc: 'Paneer in smooth spinach gravy' },
        { name: 'Paneer Lababdar', price: 550, desc: 'Rich and tangy paneer curry' },
        { name: 'Kadai Veg', price: 440, desc: 'Mixed veg with bell peppers' },
        { name: 'Aloo Gobi Adraki', price: 380, desc: 'Potato and cauliflower with ginger' },
        { name: 'Dal Tadka', price: 350, desc: 'Yellow lentils with garlic tempering' },
        { name: 'Mutter Paneer', price: 480, desc: 'Peas and cottage cheese curry' },
        { name: 'Jeera Aloo', price: 320, desc: 'Potatoes tossed with cumin seeds' },
        { name: 'Veg Biryani', price: 520, desc: 'Aromatic rice with vegetables' },
        { name: 'Baingan Bharta', price: 410, desc: 'Smoked eggplant mash with spices' },
        { name: 'Bhindi Do Pyaza', price: 390, desc: 'Okra with onions and tomatoes' },
        { name: 'Methi Matar Malai', price: 560, desc: 'Fenugreek and peas in creamy gravy' },
      ]
    },
    {
      name: 'Non-Veg Main Course',
      items: [
        { name: 'Butter Chicken', price: 650, desc: 'Tandoori chicken in buttery tomato sauce' },
        { name: 'Mutton Rogan Josh', price: 780, desc: 'Kashmiri style slow-cooked lamb' },
        { name: 'Fish Curry', price: 620, desc: 'Fresh river fish in traditional gravy' },
        { name: 'Chicken Biryani', price: 580, desc: 'Long grain basmati rice with tender chicken' },
        { name: 'Chicken Curry', price: 550, desc: 'Home style chicken gravy' },
        { name: 'Kadai Chicken', price: 590, desc: 'Spicy chicken with capsicum' },
        { name: 'Mutton Biryani', price: 790, desc: 'Lucknowi style fragrant lamb rice' },
        { name: 'Egg Curry', price: 380, desc: 'Boiled eggs in spicy onion gravy' },
        { name: 'Chicken Rara', price: 680, desc: 'Chicken chunks in minced meat gravy' },
        { name: 'Laal Maas', price: 820, desc: 'Traditional Rajasthani spicy mutton' },
        { name: 'Chicken Tikka Masala', price: 610, desc: 'Grilled chicken in spicy gravy' },
        { name: 'Keema Matar', price: 720, desc: 'Minced lamb with green peas' },
        { name: 'Prawn Masala', price: 880, desc: 'Prawns in thick spicy tomato gravy' },
        { name: 'Chicken Do Pyaza', price: 580, desc: 'Chicken with double amount of onions' },
        { name: 'Mutton Korma', price: 850, desc: 'Rich and creamy slow cooked lamb' },
      ]
    },
    {
      name: 'Cold Drinks & Beverages',
      items: [
        { name: 'Fresh Lime Soda', price: 180, desc: 'Refreshing lime with soda or water' },
        { name: 'Mango Lassi', price: 220, desc: 'Traditional yogurt based mango drink' },
        { name: 'Iced Tea', price: 150, desc: 'Lemon or Peach flavored cold tea' },
        { name: 'Cold Coffee with Ice Cream', price: 280, desc: 'Rich coffee topped with vanilla' },
        { name: 'Coca Cola / Pepsi', price: 90, desc: 'Regular aerated beverages' },
        { name: 'Fresh Watermelon Juice', price: 210, desc: 'Natural fresh fruit juice' },
        { name: 'Orange Juice', price: 210, desc: 'Natural fresh fruit juice' },
        { name: 'Mixed Fruit Shake', price: 250, desc: 'Creamy shake with seasonal fruits' },
        { name: 'Virgin Mojito', price: 240, desc: 'Mint and lime refreshing mocktail' },
        { name: 'Blue Lagoon', price: 260, desc: 'Electric blue citrus mocktail' },
        { name: 'Chocolate Milkshake', price: 240, desc: 'Thick and creamy chocolate drink' },
        { name: 'Sweet / Salted Lassi', price: 180, desc: 'Traditional whisked yogurt' },
        { name: 'Pineapple Colada', price: 280, desc: 'Creamy pineapple and coconut' },
        { name: 'Cold Bournvita', price: 190, desc: 'Chilled chocolate health drink' },
        { name: 'Sparkling Water', price: 150, desc: 'Premium carbonated water' },
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">The Royal Dining</h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">Experience our massive menu with 60+ hand-picked delicacies across 4 sections.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {categories.map((category, catIdx) => (
          <motion.div key={category.name} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} className="glassmorphism p-8 rounded-3xl">
            <h2 className="text-3xl font-bold mb-8 text-blue-400 border-b border-white/10 pb-4">{category.name}</h2>
            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar">
              {category.items.map((item, index) => (
                <div key={index} className="flex justify-between items-start group">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold group-hover:text-blue-400 transition-colors">{item.name}</h3>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                  <div className="text-xl font-bold text-slate-200">₹{item.price}</div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Restaurant;
