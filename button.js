let bill = document.querySelector('.number_area');
let people = document.querySelector('.number_people_area');
let peopleArea = document.querySelector('.people_area');
let tip = document.querySelector('.tip_all');
let all = document.querySelector('.pers_all');

let procent = document.querySelector('.procent');
let custom = document.querySelector('.custom');

let reset = document.querySelector('.reset');
let selectedProcent = 0;

function calculate() {
    let customValue = custom.value.trim();
    let peopleCount = Number(people.value);
    let peopleInvalid = people.value !== '' && peopleCount <= 0;
    let procentValue = customValue !== ''
    ? Number(customValue)
    : selectedProcent;
    let customInvalid = customValue !== '' &&
    (!Number.isFinite(procentValue) || procentValue < 0 || procentValue > 100);
    peopleArea.classList.toggle('error', peopleInvalid)
    if (bill.value === '' || people.value ==='' || peopleInvalid || customInvalid) {
    tip.textContent = '$0.00';
    all.textContent = '$0.00';
    return;
    }
    let billValue = bill.value;
    let peopleValue = people.value;
    let tipAmount = Number(billValue) * procentValue /100;
    let tipPerPerson = tipAmount / Number(peopleValue)
    let totalPerPerson = (Number(billValue) + tipAmount) / Number(peopleValue)
    all.textContent = `$${totalPerPerson.toFixed(2)}`;
    tip.textContent = `$${tipPerPerson.toFixed(2)}`;
};
procent.addEventListener('click', function(e) {
    let button = e.target.closest('button');
    if(!button) return;
    selectedProcent = Number(button.textContent.replace('%', ''));
    custom.value = '';
    calculate()
})
people.addEventListener('input', calculate);
bill.addEventListener('input', calculate);
custom.addEventListener('input', calculate);
reset.onclick = function(e) {
    bill.value = '';
    people.value = '';
    all.textContent = '$0.00';
    tip.textContent = '$0.00';
    custom.value = '';
    custom.placeholder = 'Custom';
    selectedProcent = 0;
    peopleArea.classList.remove('error');
}