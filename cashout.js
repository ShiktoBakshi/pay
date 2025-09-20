document.getElementById('btn-cash-out')
.addEventListener('click',function(event){
    event.preventDefault;
    const cashOutInput=document.getElementById('cash-out').value;

  
    console.log(cashOutInput);
    const InputPin=document.getElementById('out-pin').value;
    if(InputPin==='1234'){
        console.log('cash out');
        const balance=document.getElementById('account-balance').innerText;
        console.log(balance);
        const outMoneyNumber=parseFloat(cashOutInput);
        const balanceNumber=parseFloat(balance);
        const newBalance=balanceNumber-outMoneyNumber;
        console.log(newBalance)
        document.getElementById('account-balance').innerText=newBalance;
    }
   else{
    alert('wrong pin')
   };

    
});