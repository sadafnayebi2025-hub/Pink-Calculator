// گرفتن عناصر نمایشگر از صفحه
const currentOperandElement = document.getElementById("current-operand");
const previousOperandElement = document.getElementById("previous-operand");
const keys = document.querySelector(".keys");

// متغیرهای اصلی ماشین حساب
let currentOperand = "0";
let previousOperand = "";
let selectedOperator = null;
let shouldResetScreen = false;

// به‌روزرسانی نوشته‌های نمایشگر
function updateDisplay() {
  currentOperandElement.textContent = currentOperand;
  previousOperandElement.textContent = previousOperand;
}

// اضافه کردن یک رقم به عدد فعلی
function appendNumber(number) {
  if (currentOperand === "خطا" || shouldResetScreen) {
    currentOperand = number;
    shouldResetScreen = false;
  } else if (currentOperand === "0") {
    currentOperand = number;
  } else if (currentOperand.length < 14) {
    currentOperand += number;
  }

  updateDisplay();
}

// اضافه کردن ممیز اعشاری
function addDecimal() {
  if (shouldResetScreen || currentOperand === "خطا") {
    currentOperand = "0";
    shouldResetScreen = false;
  }

  if (!currentOperand.includes(".")) {
    currentOperand += ".";
  }

  updateDisplay();
}

// انتخاب یک عملگر ریاضی
function chooseOperator(operator) {
  if (currentOperand === "خطا") return;

  if (selectedOperator && !shouldResetScreen) {
    calculate();
  }

  previousOperand = currentOperand;
  selectedOperator = operator;
  shouldResetScreen = true;
  updateDisplay();
}

// انجام محاسبه
function calculate() {
  if (!selectedOperator || previousOperand === "") return;

  const firstNumber = Number(previousOperand);
  const secondNumber = Number(currentOperand);
  let result;

  switch (selectedOperator) {
    case "+":
      result = firstNumber + secondNumber;
      break;
    case "−":
      result = firstNumber - secondNumber;
      break;
    case "×":
      result = firstNumber * secondNumber;
      break;
    case "÷":
      if (secondNumber === 0) {
        showError();
        return;
      }
      result = firstNumber / secondNumber;
      break;
    default:
      return;
  }

  if (!Number.isFinite(result)) {
    showError();
    return;
  }

  // جلوگیری از نمایش خطاهای اعشاری طولانی جاوااسکریپت
  currentOperand = String(Number(result.toPrecision(10)));
  previousOperand = "";
  selectedOperator = null;
  shouldResetScreen = true;
  updateDisplay();
}

// نمایش پیام خطا و بازنشانی وضعیت محاسبه
function showError() {
  currentOperand = "خطا";
  previousOperand = "تقسیم بر صفر مجاز نیست";
  selectedOperator = null;
  shouldResetScreen = true;
  updateDisplay();
}

// پاک کردن همه اطلاعات
function clearCalculator() {
  currentOperand = "0";
  previousOperand = "";
  selectedOperator = null;
  shouldResetScreen = false;
  updateDisplay();
}

// تغییر علامت عدد مثبت و منفی
function changeSign() {
  if (currentOperand === "0" || currentOperand === "خطا") return;

  currentOperand = String(Number(currentOperand) * -1);
  updateDisplay();
}

// تبدیل عدد به درصد
function calculatePercent() {
  if (currentOperand === "خطا") return;

  currentOperand = String(Number(currentOperand) / 100);
  updateDisplay();
}

// حذف آخرین رقم واردشده
function deleteLastDigit() {
  if (currentOperand === "خطا" || shouldResetScreen) {
    currentOperand = "0";
    shouldResetScreen = false;
  } else {
    currentOperand = currentOperand.length > 1
      ? currentOperand.slice(0, -1)
      : "0";

    if (currentOperand === "-") {
      currentOperand = "0";
    }
  }

  updateDisplay();
}

// مدیریت کلیک روی دکمه‌ها با استفاده از event delegation
keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.number !== undefined) {
    appendNumber(button.dataset.number);
    return;
  }

  if (button.dataset.operator) {
    chooseOperator(button.dataset.operator);
    return;
  }

  switch (button.dataset.action) {
    case "clear":
      clearCalculator();
      break;
    case "sign":
      changeSign();
      break;
    case "percent":
      calculatePercent();
      break;
    case "decimal":
      addDecimal();
      break;
    case "backspace":
      deleteLastDigit();
      break;
    case "equals":
      calculate();
      break;
  }
});

// پشتیبانی از صفحه‌کلید کامپیوتر
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/^[0-9]$/.test(key)) {
    appendNumber(key);
  } else if (key === ".") {
    addDecimal();
  } else if (key === "+") {
    chooseOperator("+");
  } else if (key === "-") {
    chooseOperator("−");
  } else if (key === "*") {
    chooseOperator("×");
  } else if (key === "/") {
    event.preventDefault();
    chooseOperator("÷");
  } else if (key === "Enter" || key === "=") {
    calculate();
  } else if (key === "Backspace") {
    deleteLastDigit();
  } else if (key === "Escape") {
    clearCalculator();
  } else if (key === "%") {
    calculatePercent();
  }
});

// نمایش اولیه
updateDisplay();
