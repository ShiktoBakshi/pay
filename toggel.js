 document.getElementById('show-out-btn')
 .addEventListener('click',function(){
     document.getElementById('cash-out-form').classList.remove('hidden');
     document.getElementById('add-form').classList.add('hidden');
 });
document.getElementById('show-add-btn')
.addEventListener('click',function(){
    
     document.getElementById('add-form').classList.remove('hidden');
      document.getElementById('cash-out-form').classList.add('hidden');
});