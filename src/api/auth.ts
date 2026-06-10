import api from "./axios";

export const loginRequest = async (
  username: string,
  password: string
) => {
  const params = new URLSearchParams();

  params.append("username", username);
  params.append("password", password);

  const response = await api.post(
    "/login",
    params,
    {
      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded",
      },
    }
  );
  return response.data;
};
