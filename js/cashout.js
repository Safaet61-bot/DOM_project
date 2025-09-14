document.getElementById('btn-out-money').addEventListener('click', function(event) {
    event.preventDefault();

    const out_money = document.getElementById('cashout-money').value;
    const pin = document.getElementById('cashout-pin').value;

    if(out_money.length === 0 || pin.length === 0){
        alert('Please fill in all fields');
        return;
    }

    if(pin === "1232"){
        const balance = parseFloat(document.getElementById('account-balance').innerText);
        if(parseFloat(out_money) > balance){
            alert('Insufficient funds');
            return;
        }
        const new_balance = balance - parseFloat(out_money);
        document.getElementById('account-balance').innerText = new_balance;
        alert('Cashout successful. New balance: ' + new_balance);
    } else {
        alert('Invalid pin');
    }
});
