// ============================================
// taxCalculator.js
// ============================================

export function calculateVAT(

    amount,

    rate = 7.5

) {

    const vat =
    (amount * rate) / 100;

    const total =
    amount + vat;

    return {

        amount,

        vat,

        total

    };

}