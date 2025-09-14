document.getElementById('btn-login')
.addEventListener('click', function(event) {
    event.preventDefault();

    const phonenumber = document.getElementById('phone-number').value;
    const pin = document.getElementById('pin').value;

    if(phonenumber.length === 0 || pin.length === 0){
        alert('Please fill in all fields');
        return;
    }

    if(phonenumber === "01793205061" && pin === "1232"){
        console.log('Login successful');
        window.location.href = './home_page.html';
    } else {
        alert('Invalid phone number or pin');
        return;
    }
});
