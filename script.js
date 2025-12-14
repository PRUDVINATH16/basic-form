let currentStep = 1;

const steps = {
  1: document.getElementById("step1"),
  2: document.getElementById("step2"),
  3: document.getElementById("step3"),
};

const tabs = {
  1: document.getElementById("tab1"),
  2: document.getElementById("tab2"),
  3: document.getElementById("tab3"),
};

const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");

function showStep(step) {
  Object.values(steps).forEach(s => s.classList.add("d-none"));
  Object.values(tabs).forEach(t => t.classList.remove("active"));

  steps[step].classList.remove("d-none");
  tabs[step].classList.add("active");

  backBtn.classList.toggle("d-none", step === 1);
  nextBtn.textContent = step === 3 ? "Submit" : "Next →";
}

function validateStep(step) {
  let valid = true;

  function error(id, msg) {
    document.getElementById("err-" + id).textContent = msg;
    valid = false;
  }

  document.querySelectorAll(".error-msg").forEach(e => e.textContent = "");

  if (step === 1) {
    if (!firstName.value.trim()) error("firstName", "First Name Required");
    if (!email.value.match(/\S+@\S+\.\S+/)) error("email", "Email Required");
    if (!gender.value) error("gender", "Select gender");
    if (!mobile.value.match(/^\d{10}$/)) error("mobile", "10 digits mobile number required");
  }

  if (step === 2) {
    if (!degree.value) error("degree", "Degree Required");
    if (!university.value.trim()) error("university", "University Required");
    if (year.value.length !== 4) error("year", "Enter valid year");
    if (!grade.value.trim()) error("grade", "Grade Required");
  }

  if (step === 3) {
    if (!street.value.trim()) error("street", "Street Required");
    if (!city.value.trim()) error("city", "City Required");
    if (!state.value.trim()) error("state", "State Required");
  }

  return valid;
}

nextBtn.onclick = () => {
  if (!validateStep(currentStep)) return;

  if (currentStep === 3) {
    document.getElementById("successPopup").classList.remove("d-none");
  } else {
    currentStep++;
    showStep(currentStep);
  }
};

backBtn.onclick = () => {
  currentStep--;
  showStep(currentStep);
};

showStep(1);
