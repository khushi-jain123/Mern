// // backend/test-email-config.js
// import transporter from './config/emailConfig.js';
// import dotenv from 'dotenv';

// dotenv.config();

// console.log("--- AyurSutra Email Configuration Test ---");
// console.log("Checking .env variables...");
// console.log("EMAIL_USER:", process.env.EMAIL_USER ? "FOUND" : "NOT FOUND");
// console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "FOUND (HIDDEN)" : "NOT FOUND");

// const testMail = async () => {
//     try {
//         console.log("\nAttempting to connect to Gmail servers...");
        
//         // This verifies the connection and credentials
//         await transporter.verify();
//         console.log("✅ Success: Connection established and credentials are valid.");

//         // Optional: Send an actual test mail to yourself
//         const mailOptions = {
//             from: process.env.EMAIL_USER,
//             to: process.env.EMAIL_USER, // Sending to yourself
//             subject: 'AyurSutra System Test',
//             text: 'If you are reading this, your backend email system is working perfectly!'
//         };

//         console.log("Sending test email to", process.env.EMAIL_USER, "...");
//         const info = await transporter.sendMail(mailOptions);
//         console.log("✅ Email sent successfully! Response:", info.response);

//     } catch (error) {
//         console.error("❌ Test Failed!");
//         console.error("Error Message:", error.message);
//         console.log("\n--- Troubleshooting Tips ---");
//         console.log("1. Ensure 2-Step Verification is ON in your Google Account.");
//         console.log("2. Verify your App Password is correct (no spaces).");
//         console.log("3. Check if your internet connection is stable.");
//     }
// };

// testMail();