// ============================================
// receiptGenerator.js
// ============================================

export function generateReceipt({

    paymentReference,

    amount,

    customer

}) {

    return {

        receiptNumber:
        "RCT-" + Date.now(),

        paymentReference,

        amount,

        customer,

        paidAt:
        new Date()

    };

}