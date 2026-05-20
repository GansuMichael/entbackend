// ============================================
// exchangeRates.js
// ============================================

export const currencies = {

    NGN: 1,

    USD: 0.00067,

    XOF: 0.41,

    EUR: 0.00062

};

export function convertCurrency(

    amount,

    from,

    to

) {

    const base =
    amount / currencies[from];

    return base * currencies[to];

}