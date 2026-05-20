import cron from "node-cron";

import {

    sendReminder

} from "../payments/reminders.js";

cron.schedule("0 8 * * *", () => {

    console.log(
        "Running reminder system"
    );

});