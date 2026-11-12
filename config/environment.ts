const baseURL = process.env.BASE_URL ?? 'https://automationexercise.com';

export const environment = {
  baseURL: baseURL.replace(/\/+$/, ''),
};
