import cron from "node-cron";

import {

    reconcilePayments

} from "../payments/reconciliation.js";

cron.schedule("*/30 * * * *", () => {

    reconcilePayments();

});