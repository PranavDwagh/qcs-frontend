import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3001/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  signup: (email, password) =>
    api.post("/signup", { user: { email, password } }),

  login: (email, password) => api.post("/login", { user: { email, password } }),

  logout: () => api.delete("/logout"),

  googleAuth: () =>
    (window.location.href = `${API_URL}/users/auth/google_oauth2`),

  facebookAuth: () => (window.location.href = `${API_URL}/users/auth/facebook`),
};

// Cards APIs
export const cardsAPI = {
  getAll: (userId) => api.get(`/users/${userId}/cards`),

  getOne: (userId, cardId) => api.get(`/users/${userId}/cards/${cardId}`),

  getByToken: (shareToken) => api.get(`/cards/${shareToken}`),

  create: (userId, cardData) => {
    const formData = new FormData();
    Object.keys(cardData).forEach((key) => {
      if (cardData[key] !== null && cardData[key] !== undefined) {
        formData.append(`card[${key}]`, cardData[key]);
      }
    });
    return api.post(`/users/${userId}/cards`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  update: (userId, cardId, cardData) => {
    const formData = new FormData();
    Object.keys(cardData).forEach((key) => {
      if (cardData[key] !== null && cardData[key] !== undefined) {
        formData.append(`card[${key}]`, cardData[key]);
      }
    });
    return api.patch(`/users/${userId}/cards/${cardId}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  delete: (userId, cardId) => api.delete(`/users/${userId}/cards/${cardId}`),

  generateImage: (cardId) =>
    api.post(`/cards/${cardId}/generate_image`, {}, { responseType: "blob" }),
};

export default api;
