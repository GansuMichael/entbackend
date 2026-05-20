// ============================================
// invoiceGenerator.js
// ============================================

export function generateInvoice({

    customer,

    plan,

    amount,

    vat,

    total

}) {

    return {

        invoiceNumber:
        "INV-" + Date.now(),

        customer,

        plan,

        amount,

        vat,

        total,

        issuedAt:
        new Date()

    };

}