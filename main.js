
const userInput = document.getElementById("date");
const result = document.getElementById("result");
const goBtn = document.getElementById("go");


userInput.max = new Date().toISOString().split("T")[0];

goBtn.addEventListener("click", calculateAge);

function calculateAge() {
  if (!userInput.value) {
    result.textContent = "Please select your birth date.";
    return;
  }


  const birth = new Date(userInput.value + "T00:00:00");
  const today = new Date();

  
  if (birth > today) {
    result.textContent = "Birth date cannot be in the future.";
    return;
  }

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  
  if (days < 0) {
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
    months--;
  }

  
  if (months < 0) {
    months += 12;
    years--;
  }

  result.innerHTML = `You are <span>${years}</span> years, <span>${months}</span> months and <span>${days}</span> days old.`;
}