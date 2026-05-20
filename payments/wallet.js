// ============================================
// wallet.js
// ============================================

export async function creditWallet({

    userId,

    amount

}) {

    console.log(

        `Wallet credited:
        ${userId} => ${amount}`

    );

}

export async function debitWallet({

    userId,

    amount

}) {

    console.log(

        `Wallet debited:
        ${userId} => ${amount}`

    );

}