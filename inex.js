document.getElementById('login-btn')
.addEventListener('click',function(event){
    event.preventDefault
    console.log('login btn clicked');

    const PhoneNumber=document.getElementById('phone-number').value;
    const PinNumber=document.getElementById('pin-number').value;
 if(PhoneNumber==='1234' && PinNumber==='12' ){
    console.log('you are login')
    window.location.href='/home.html'
 }
 else{
    alert('wrong phone number or pin')
 }

})