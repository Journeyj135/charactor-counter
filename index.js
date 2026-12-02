const textAreaEl = document.querySelector('#textarea');
const totalCounterEl = document.getElementById('total-counter');
const remainingCounterEl = document.querySelector('#remaining-counter');


textAreaEl.addEventListener('keyup', () => {
    updateCounter();
});

updateCounter()

function updateCounter(){
    totalCounterEl.innerText = textAreaEl.value.length;

    remainingCounterEl.innerText = textAreaEl.getAttribute('maxLength') - textAreaEl.value.length;
};