console.log("script js added");
const donationHistory = document.getElementById('donation-history');
const donationBtn = document.getElementById('donation-btn');
const floodDonationBtn = document.getElementById('flood-donation-btn');
let floodDonationStore =  parseFloat(document.getElementById('flood-donation-store').innerText);
const floodDonationStore0 =  document.getElementById('flood-donation-store');
let totalAmount = parseFloat(document.getElementById('total-amount').innerText)
let totalAmount0 = document.getElementById('total-amount')
let quotaProtestAmount = document.getElementById('quota-protest-amount');
let quotaProtestAmount0 = parseFloat(document.getElementById('quota-protest-amount').innerText);
const donateQuota = document.getElementById('donate-quota');
const modal = document.getElementById('modal');
const closeConf = document.getElementById('close-conf');
const section0 = document.getElementById('section0');
const section1 = document.getElementById('section1');
const section2 = document.getElementById('section2');
const dateTime = document.getElementById('date-time')
console.log(dateTime);

donationBtn.addEventListener('click', function () {
    donationHistory.classList.remove('bg-blue-500' , 'text-white');
    donationHistory.classList.add('bg-[#1111114D]', 'text-gray-700')
    donationBtn.classList.remove('bg-[#1111114D]', 'text-gray-700');
    donationBtn.classList.add('bg-blue-500' , 'text-white');
})

donationHistory.addEventListener('click', function () {
    donationBtn.classList.remove('bg-blue-500', 'text-white')
    donationBtn.classList.add('bg-[#1111114D]', 'text-gray-700')
    donationHistory.classList.remove('text-gray-700', 'bg-[#1111114D]')
    donationHistory.classList.add('bg-blue-500' , 'text-white')
})

floodDonationBtn.addEventListener('click', function () {
    const floodDonationAmount =  parseFloat(document.getElementById('flood-donation-amount').value);
    const floodDonationAmount0 =  document.getElementById('flood-donation-amount');
    if (isNaN(floodDonationAmount)) {
        alert("please give a valid amount")
        floodDonationAmount0.value = " ";
    } else {
        console.log(floodDonationAmount);
        floodDonationStore = floodDonationStore + floodDonationAmount;
        floodDonationStore0.innerText = floodDonationStore;
        totalAmount = totalAmount - floodDonationAmount;
        const p = document.createElement('p');
        p.innerText = `${floodDonationAmount} Taka is Donated for Flood Relief in Feni,Bangladesh`;
        p.classList.add('border-2', 'border-gray-300', 'p-2', 'rounded', 'shadow-lg' , 'text-center' , 'font-bold', 'text-[#111111]', 'w-[80%]','mx-auto', 'mb-2')
        section2.appendChild(p);
        totalAmount0.innerText = totalAmount;
        modal.classList.remove('hidden')
        closeConf.addEventListener('click', function () {
            modal.classList.add('hidden')
        })
        floodDonationAmount0.value = "";
  } 
    
    
})
donateQuota.addEventListener('click', function () {
    const quotaProtestInput =  parseFloat(document.getElementById('quota-protest-input').value);
    const quotaProtestInput0 =  document.getElementById('quota-protest-input');
    if (isNaN(quotaProtestInput)) {
        alert("please give a valid amount")
    } else {
        totalAmount = totalAmount - quotaProtestInput;
        totalAmount0.innerText = totalAmount;
        quotaProtestAmount0 = quotaProtestAmount0 + quotaProtestInput;
        // console.log(quotaProtestAmount);
        const p = document.createElement('p');
        p.innerText = `${quotaProtestInput} Taka is Donated for Aid for Injured in the Quota Movement, Bangladesh`;
        p.classList.add('border-2', 'border-gray-300', 'p-2', 'rounded', 'shadow-lg' , 'text-center' , 'font-bold', 'text-[#111111]', 'w-[80%]','mx-auto', 'mb-2')
        section2.appendChild(p);

        quotaProtestAmount.innerText = quotaProtestAmount0; 
        quotaProtestInput0.value =  ' ';
        modal.classList.remove('hidden')
        closeConf.addEventListener('click', function () {
            modal.classList.add('hidden') 
        })
    }
})

donationHistory.addEventListener('click', function () {
  section0.classList.add('hidden')  
  section1.classList.add('hidden')  
  section2.classList.remove('hidden')
  donationBtn.addEventListener('click', function () {
    section2.classList.add('hidden')
    
  }) 
})

donationBtn.addEventListener('click', function () {
    section0.classList.remove('hidden')
    section1.classList.remove('hidden')
    
})

floodDonationBtn.addEventListener

const now = new Date();
const date = now.toLocaleDateString('en-GB');       // 21/06/2025
const time = now.toLocaleTimeString('en-GB');       // 08:39:11

// document.getElementById('date-time').textContent = `Date : ${date} Time : ${time}`;
console.log(date, time);
