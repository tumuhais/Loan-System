export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/;
  return phoneRegex.test(phone);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateUsername = (username) => {
  return username && username.length >= 3 && /^[a-zA-Z0-9_-]+$/.test(username);
};

export const validateLoanAmount = (amount) => {
  return !isNaN(amount) && amount > 0;
};

export const validateInterestRate = (rate) => {
  return !isNaN(rate) && rate >= 0 && rate <= 100;
};

export const validateLoanTerm = (months) => {
  return Number.isInteger(months) && months > 0 && months <= 360;
};

export const validateDate = (dateString) => {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};

export const validateNationalId = (id) => {
  return id && id.length >= 5;
};

export const validateMonthlyIncome = (income) => {
  return !isNaN(income) && income >= 0;
};
