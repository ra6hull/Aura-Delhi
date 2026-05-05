import express from 'express';
import http from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import { Server } from 'socket.io';

// Load env vars
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
  res.send('Hotel Management API is running...');
});

import { supabase } from './config/supabase';
import { sendEmail, sendAdminNotification } from './utils/mailer';

// Auth Routes (Supabase Integration)
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  
  if (error) {
    return res.status(400).json({ error: error.message });
  }

  // Send login email
  await sendEmail(email, 'Login Alert - Aura Delhi', `You have successfully logged into your Aura Delhi account.`);

  res.json({ message: 'Login successful', user: data.user, session: data.session });
});

app.post('/api/auth/register', async (req, res) => {
  const { email, password, name } = req.body;
  const { data, error } = await supabase.auth.signUp({ 
    email, 
    password,
    options: { data: { name } }
  });
  
  if (error) {
    return res.status(400).json({ error: error.message });
  }

  // Send registration emails
  await sendEmail(email, 'Welcome to Aura Delhi', `Welcome to Aura Delhi! Your account has been created successfully.`);
  await sendAdminNotification('New User Registration', `A new user registered: ${email}`);

  res.json({ message: 'Registration successful. Check your email for verification.', user: data.user });
});

// Bookings Route
app.post('/api/bookings', async (req, res) => {
  const { item, price, date, checkoutDate, email } = req.body;
  
  if (!email) {
    return res.status(401).json({ error: 'You must be logged in to book.' });
  }

  // Extract only the date part to check for daily availability
  const dateOnly = date.split(' at ')[0];

  // 1. Check Availability
  const { data: existingBooking, error: checkError } = await supabase
    .from('bookings')
    .select('*')
    .eq('item_name', item)
    .ilike('booking_date', `${dateOnly}%`);

  if (checkError) {
    console.error('Check Availability Error:', checkError);
  }

  if (existingBooking && existingBooking.length > 0) {
    return res.status(400).json({ error: 'This room is already booked for the selected date. Please choose another date or room.' });
  }

  // 2. Insert booking into Supabase Database
  const { error: insertError } = await supabase
    .from('bookings')
    .insert([
      { 
        item_name: item, 
        price: price, 
        booking_date: date, 
        checkout_date: checkoutDate, // Manual checkout date from user
        user_email: email 
      }
    ]);

  if (insertError) {
    console.error('Database Error:', insertError);
    return res.status(500).json({ error: 'Failed to save booking to database.' });
  }

  const bookingDetails = `Booking Confirmed!\n\nItem: ${item}\nPrice: ₹${price}\nCheck-in: ${date}\nCheck-out: ${checkoutDate}\n\nThank you for choosing Aura Delhi.`;
  
  // Email to user
  await sendEmail(email, 'Booking Confirmation - Aura Delhi', bookingDetails);
  
  // Email to Admin
  await sendAdminNotification('New Booking Received', `New booking by ${email}:\n\nItem: ${item}\nPrice: ₹${price}\nCheck-in: ${date}\nCheck-out: ${checkoutDate}`);

  res.json({ message: 'Booking successful!' });
});

// Feedback & Query Route
app.post('/api/feedback', async (req, res) => {
  const { name, email, message, type, rating } = req.body;

  // Save to Supabase Database
  const { error } = await supabase
    .from('feedback')
    .insert([{ 
      user_name: name, 
      user_email: email, 
      message, 
      type, 
      rating: rating || 0 
    }]);

  if (error) {
    console.error('Feedback DB Error:', error);
  }

  // Notify Admin
  await sendAdminNotification(
    `New ${type} Received from ${name}`,
    `Type: ${type}\nRating: ${rating || 'N/A'}/5\nFrom: ${name} (${email})\n\nMessage: ${message}`
  );

  res.json({ message: 'Feedback received!' });
});

// Socket.io for Real-time communication
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);
  
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
  
  // Example real-time event for guide or room availability
  socket.on('check_availability', (data) => {
    io.emit('availability_update', { roomType: data.roomType, available: true });
  });
});

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
