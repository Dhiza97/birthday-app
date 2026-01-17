import app from './app.js';
import birthdayJob from "./cron/birthdayJob.js";

birthdayJob();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});