const URLS = {
  HOME: '/',
  LOGIN: '/login',
  FEED: '/feed',
  LOGOUT: '/logout',
};

const ENDPOINTS = {
  BASE_URL: '/api',
  LOGIN: '/login',
  ANSWERS: '/answers',
  ANSWER_BY_ID: (id) => `/answers?promptId=${id}`,
  ACTIVE_PROMPT: '/prompts',
};

export default {
  URLS,
  ENDPOINTS,
};
