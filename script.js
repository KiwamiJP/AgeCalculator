let userInput = document.getElementById('date');
let resultTag = document.getElementById('result');
let btnCalculateTag = document.getElementsByClassName('btnCalculate')[0];
userInput.max = new Date().toISOString().split('T')[0];

calculateAge = () => {
  if (!userInput.value) {
    resultTag.classList.remove('has-result');
    resultTag.innerHTML = `
      <div class="result-placeholder">
        <svg class="placeholder-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5"/>
          <path d="M12 8V12L14.5 14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <p>Please select your birth date first</p>
      </div>
    `;
    return;
  }

  let birthDate = new Date(userInput.value);
  let birthDay = birthDate.getDate();
  let birthMonth = birthDate.getMonth()+1;
  let birthYear = birthDate.getFullYear();

  let currentDate = new Date();
  let currentMonth = currentDate.getMonth()+1;
  let currentDay = currentDate.getDate();
  let currentYear = currentDate.getFullYear();
  
  let Day,Month,Year;
  Year = currentYear - birthYear;
  if(currentMonth > birthMonth){
    Month = currentMonth - birthMonth;
  }else{
    Year--;
    Month = 12+currentMonth-birthMonth;
  }
  if(currentDay >= birthDay){
    Day = currentDay - birthDay;
  }else{
    Month--;
    Day = getDaysInMonth(birthYear,birthMonth)+currentDay-birthDay;
  }if(Month < 0){
    Month = 11;
    Year--;
  }
  
  resultTag.classList.add('has-result');
  resultTag.innerHTML = `
    <div class="result-content">
      <div class="result-title">Your Age</div>
      <div class="age-display">
        <div class="age-item">
          <span class="age-value">${Year}</span>
          <span class="age-label">Year${Year !== 1 ? 's' : ''}</span>
        </div>
        <div class="age-item">
          <span class="age-value">${Month}</span>
          <span class="age-label">Month${Month !== 1 ? 's' : ''}</span>
        </div>
        <div class="age-item">
          <span class="age-value">${Day}</span>
          <span class="age-label">Day${Day !== 1 ? 's' : ''}</span>
        </div>
      </div>
    </div>
  `;
}
getDaysInMonth=(year,month)=>{
  return new Date(year,month,0).getDate();
}
btnCalculateTag.addEventListener('click',()=>{
  calculateAge();
});