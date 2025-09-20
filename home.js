document.getElementById('btn-add-money')
.addEventListener('click',function(event){
    event.preventDefault;
    const AddMoneyInput=document.getElementById('add-money').value;

  
    console.log(AddMoneyInput);
    const InputPin=document.getElementById('add-pin').value;
    if(InputPin==='1234'){
        console.log('add money');
        const balance=document.getElementById('account-balance').innerText;
        console.log(balance);
        const addMoneyNumber=parseFloat(AddMoneyInput);
        const balanceNumber=parseFloat(balance);
        const newBalance=addMoneyNumber+balanceNumber;
        console.log(newBalance)
        document.getElementById('account-balance').innerText=newBalance;
    }
   else{
    alert('wrong pin')
   };

    
});