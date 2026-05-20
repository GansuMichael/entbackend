// ============================================
// affiliate.js
// ============================================

export function calculateCommission(

    amount,

    rate = 10

) {

    return (amount * rate) / 100;

}