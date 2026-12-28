const BASE_URL = import.meta.env.VITE_WP_API_URL;

export const getData = async (endpoint, params = {}) => {
  const query = new URLSearchParams(params).toString();

  const url = `${BASE_URL}/${endpoint}${
    query ? (BASE_URL.includes("?") ? "&" : "?") + query : ""
  }`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return {
    data: await response.json(),
    total: Number(response.headers.get("X-WP-Total") || 0),
    totalPages: Number(response.headers.get("X-WP-TotalPages") || 0),
  };
};