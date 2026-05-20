import cron from "node-cron";

import {

    autoRenewSubscriptions

} from "../payments/autoRenew.js";

cron.schedule("0 0 * * *", () => {

    autoRenewSubscriptions();

});