import api from "./axios";

export const getUsername = async () => {
  const response =
    await api.get("/username");

  return response.data;
};

export const getFlights = async (
  page: number,
  size: number
) => {
  const response =
    await api.get(
      `/list?page=${page}&size=${size}`
    );

  return response.data;
};

export const logoutRequest =
  async () => {
    const response =
      await api.post("/logout");

    return response.data;
  };