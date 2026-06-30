// Mock service layer simulating API calls with axios-like interface and latency
import { users } from '../data/users';
import { requests } from '../data/requests';
import { categories } from '../data/categories';
import { reviews } from '../data/reviews';

const delay = (ms = 500) => new Promise((res) => setTimeout(res, ms));

export const userService = {
  getAll: async () => { await delay(); return users; },
  getById: async (id) => { await delay(300); return users.find((u) => u.id === id); },
};

export const requestService = {
  getAll: async () => { await delay(); return requests; },
  getById: async (id) => { await delay(300); return requests.find((r) => r.id === id); },
  create: async (data) => { await delay(700); return { ...data, id: 'r' + Date.now() }; },
};

export const categoryService = {
  getAll: async () => { await delay(); return categories; },
};

export const reviewService = {
  getByUserId: async (userId) => { await delay(300); return reviews.filter((r) => r.targetUserId === userId); },
};
