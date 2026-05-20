// ============================================
// reminders.js
// ============================================

export async function sendReminder({

    email,

    plan,

    expiresAt

}) {

    console.log(

        `
        Reminder sent to ${email}
        for ${plan}
        expiring ${expiresAt}
        `

    );

}