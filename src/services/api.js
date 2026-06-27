const API_BASE_URL = "http://localhost:5000/api";

// Helper function to get auth token
const getAuthToken = () => localStorage.getItem("anso_token");

// Helper function for API requests
const apiCall = async (endpoint, method = "GET", data = null) => {
  const token = getAuthToken();
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { "Authorization": `Bearer ${token}` })
    },
    ...(data && { body: JSON.stringify(data) })
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "API Error");
  }
  
  return response.json();
};

// BORROWER APIs
export const borrowerAPI = {
  getAll: () => apiCall("/borrowers"),
  getById: (id) => apiCall(`/borrowers/${id}`),
  create: (data) => apiCall("/borrowers", "POST", data),
  update: (id, data) => apiCall(`/borrowers/${id}`, "PUT", data),
  delete: (id) => apiCall(`/borrowers/${id}`, "DELETE"),
  search: (query) => apiCall(`/borrowers/search?search=${query}`)
};

// LOAN APIs
export const loanAPI = {
  getAll: () => apiCall("/loans"),
  getById: (id) => apiCall(`/loans/${id}`),
  getByBorrower: (borrowerId) => apiCall(`/loans/borrower/${borrowerId}`),
  create: (data) => apiCall("/loans", "POST", data),
  update: (id, data) => apiCall(`/loans/${id}`, "PUT", data),
  delete: (id) => apiCall(`/loans/${id}`, "DELETE"),
  getStats: () => apiCall("/loans/stats")
};

// REPAYMENT APIs
export const repaymentAPI = {
  getAll: () => apiCall("/repayments"),
  getById: (id) => apiCall(`/repayments/${id}`),
  getByLoan: (loanId) => apiCall(`/repayments/loan/${loanId}`),
  create: (data) => apiCall("/repayments", "POST", data),
  update: (id, data) => apiCall(`/repayments/${id}`, "PUT", data),
  delete: (id) => apiCall(`/repayments/${id}`, "DELETE"),
  getStats: () => apiCall("/repayments/stats")
};

// AUTH APIs
export const authAPI = {
  login: (credentials) => apiCall("/auth/login", "POST", credentials),
  register: (data) => apiCall("/auth/register", "POST", data),
  getCurrentUser: () => apiCall("/auth/me"),
  logout: () => apiCall("/auth/logout", "POST")
};
