// ============================================
// mobileMoney.js
// ============================================

// MTN
// Orange
// Moov
// Wave
// Airtel

export async function processMobileMoney({

    provider,

    phone,

    amount,

    currency

}) {

    try {

        console.log(

            `Processing ${provider}
            Mobile Money Payment`

        );

        return {

            success: true,

            transactionId:
            "MM-" + Date.now(),

            provider,

            amount,

            currency

        };

    } catch (error) {

        console.error(error);

        throw new Error(
            "Mobile money payment failed"
        );

    }

}