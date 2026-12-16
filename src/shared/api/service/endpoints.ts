export const DOMAIN = "http://localhost:8080"
export const API_DOMAIN = `${DOMAIN}/api`

export const ENPOINTS = {
  // auth
  LOGIN: `${API_DOMAIN}/auth/login`,
  LOGOUT: `${API_DOMAIN}/auth/logout`,
  REGISTER: `${API_DOMAIN}/auth/register`,
  REFRESH_TOKEN: `${API_DOMAIN}/auth/refresh`,

  // user
  GET_USER: `${API_DOMAIN}/user/`,

  // task
  TASK_ROUTE: `${API_DOMAIN}/task/`,
  GET_USER_TASKS: `${API_DOMAIN}/task/user`,
  GET_USER_TASKS_STATISTICS: `${API_DOMAIN}/task/user/statistics`,
  REORDER_TASKS: `${API_DOMAIN}/task/reorder`,

  // tags
  TAG_ROUTE: `${API_DOMAIN}/tag/`,
  GET_USER_TAGS: `${API_DOMAIN}/tag/user`,
  UPDATE_TAG_LIST: `${API_DOMAIN}/tag/list`,
}
