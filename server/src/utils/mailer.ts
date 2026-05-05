import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const ADMIN_EMAIL = 'abhisingh329624@gmail.com';

// Setup transporter dynamically
let transporterPromise: Promise<nodemailer.Transporter>;

const initTransporter = async () => {
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    const isGmail = (process.env.SMTP_HOST || '').includes('gmail.com');
    
    if (isGmail) {
      return nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    }

    const port = parseInt(process.env.SMTP_PORT || '465');
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: port,
      secure: port === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  } else {
    const testAccount = await nodemailer.createTestAccount();
    console.log('✨ No SMTP credentials found. Created temporary test account:', testAccount.user);
    return nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
  }
};

transporterPromise = initTransporter();

export const sendEmail = async (to: string, subject: string, text: string, html?: string) => {
  const transporter = await transporterPromise;
  console.log('--------------------------------------------------');
  console.log(`🚀 ATTEMPTING TO SEND EMAIL TO: ${to}`);
  console.log(`📝 SUBJECT: ${subject}`);
  console.log(`📄 CONTENT: ${text}`);
  console.log('--------------------------------------------------');

  try {
    const info = await transporter.sendMail({
      from: `"Aura Delhi Hotel" <${process.env.SMTP_USER}>`,
      to,
      subject,
      text,
      html,
    });
    console.log(`✅ Email successfully sent to ${to}! Message ID: ${info.messageId}`);
    
    // Log the Ethereal URL if applicable
    const testUrl = nodemailer.getTestMessageUrl(info);
    if (testUrl) {
      console.log(`🔗 VIEW TEST EMAIL AT: ${testUrl}`);
    }
    
    return info;
  } catch (error) {
    console.error('❌ FAILED TO SEND EMAIL:', error);
    console.log('💡 TIP: Check your .env file for SMTP_USER and SMTP_PASS if you want to send real emails.');
  }
};

export const sendAdminNotification = async (subject: string, text: string) => {
  return sendEmail(ADMIN_EMAIL, subject, text);
};
