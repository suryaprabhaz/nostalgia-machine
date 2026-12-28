// The coin is a local interaction. No payment data or network requests.
const Coin = {
    insert() {
        const button = document.getElementById('insert');
        if (button.disabled || STATE.isProcessing) return;
        button.disabled = true;
        document.getElementById('payment-trigger').style.display = 'none';
        App.processTicket();
    }
};
