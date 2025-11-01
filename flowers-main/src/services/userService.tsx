// src/services/userService.js
import { get, post, put, del } from '../services/api';

const USER_API = '/users';

export const getUsers = async () => {
  return await get(USER_API);
};

export const getUserById = async (id) => {
  return await get(`${USER_API}/${id}`);
};

export const addUser = async (userData) => {
  return await post(USER_API, userData);
};

export const updateUser = async (id, userData) => {
  return await put(`${USER_API}/${id}`, userData);
};

export const deleteUser = async (id) => {
  return await del(`${USER_API}/${id}`);
};
