import cron from "node-cron";
import User from "../models/User.js";
import transporter from "../config/mailer.js";

const birthdayJob = () => {
  cron.schedule("0 7 * * *", async () => {
    console.log("Running birthday cron job...");

    try {
      const today = new Date();
      const todayMonth = today.getMonth();
      const todayDate = today.getDate();

      // Fetch all users (small app approach)
      const users = await User.find();

      const birthdayUsers = users.filter((user) => {
        const dob = new Date(user.dateOfBirth);
        return (
          dob.getMonth() === todayMonth &&
          dob.getDate() === todayDate
        );
      });

      if (birthdayUsers.length === 0) {
        console.log("No birthdays today");
        return;
      }

      for (const user of birthdayUsers) {
        const mailOptions = {
          from: process.env.SENDER_EMAIL,
          to: user.email,
          subject: `🎂 Happy Birthday, ${user.username}!`,
          html: `
            <div style="font-family: Arial, sans-serif;">
              <h2>Happy Birthday 🎉</h2>
              <p>Dear ${user.username},</p>
              <p>
                Wishing you a day filled with joy, laughter, and success.
                Thank you for being part of our community!
              </p>
              <p>🎁 Have a wonderful celebration! 🎁</p>
              <br />
              <p>— The Team</p>
            </div>
          `,
        };

        await transporter.sendMail(mailOptions);
        console.log(`Birthday email sent to ${user.email}`);
      }
    } catch (error) {
      console.error("Birthday cron job error:", error);
    }
  });
};

export default birthdayJob;