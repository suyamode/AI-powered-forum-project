import { apiClient } from "../core/api.client.js";

function toAdminError(error) {
  const result = new Error(
    error.response?.data?.msg || error.response?.data?.message ||
    "Admin request failed. Please try again.",
  );
  result.status = error.response?.status;
  return result;
}

async function listUsers(params = {}) {
  try { return (await apiClient.get("/api/admin/management/users", { params })).data.data; }
  catch (error) { throw toAdminError(error); }
}
async function updateUserRole(userId, role) {
  try { return (await apiClient.patch("/api/admin/management/users/" + userId + "/role", { role })).data.data; }
  catch (error) { throw toAdminError(error); }
}
async function updateUserStatus(userId, isActive) {
  try { return (await apiClient.patch("/api/admin/management/users/" + userId + "/status", { isActive })).data.data; }
  catch (error) { throw toAdminError(error); }
}
async function listQuestions(params = {}) {
  try { return (await apiClient.get("/api/admin/management/questions", { params })).data.data; }
  catch (error) { throw toAdminError(error); }
}
async function deleteQuestion(questionHash) {
  try { return (await apiClient.delete("/api/admin/management/questions/" + encodeURIComponent(questionHash))).data.data; }
  catch (error) { throw toAdminError(error); }
}

export const adminService = { listUsers, updateUserRole, updateUserStatus, listQuestions, deleteQuestion };
