// Toggle Add Money and Cash Out forms
document.getElementById('show-add-money').addEventListener('click', () => {
    document.getElementById('add-money-form').classList.remove('hidden');
    document.getElementById('cashout-form').classList.add('hidden');
});

document.getElementById('show-cashout').addEventListener('click', () => {
    document.getElementById('cashout-form').classList.remove('hidden');
    document.getElementById('add-money-form').classList.add('hidden');
});

// Add money
document.getElementById('btn-add-money').addEventListener('click', function(event) {
    event.preventDefault();

    const add_money = document.getElementById('input-add-money').value;
    const pin = document.getElementById('pin-number').value;

    if(add_money.length === 0 || pin.length === 0){
        alert('Please fill in all fields');
        return;
    }

    if(pin === "1232"){
        const balance = document.getElementById('account-balance').innerText;
        const new_balance = parseFloat(balance) + parseFloat(add_money);
        document.getElementById('account-balance').innerText = new_balance;
        alert('Money added successfully. New balance: ' + new_balance);
    } else {
        alert('Invalid pin');
    }
});
