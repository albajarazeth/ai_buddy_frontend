import axios from "axios";

export const URL = "http://127.0.0.1:8000/api/";
export const ENDPOINTS = {
  REGISTER: "register/",
  LOGIN: "login/",
  SEND_MESSAGE: "send-message/",
} as const;

export const get = async <T = unknown,>(
  endpoint: string
): Promise<T | null> => {
  const fullUrl = URL + endpoint;

  try {
    const response: any = await axios.get(fullUrl);

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as any;

      console.error("GET Request Failed:", {
        status: axiosError.response?.status,
      });
    } else {
      console.error("An unexpected error occurred during GET:", error);
    }

    return null;
  }
};

export const post = async <T = unknown,>(
  endpoint: string,
  data: any,
  token?: string
): Promise<T | null> => {
  const fullUrl = URL + endpoint;

  try {
    const response = await axios.post(fullUrl, data, {
      headers: token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : undefined,
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("POST Request Failed:", {
        status: error.response?.status,
        message: error.response?.data,
      });
    } else {
      console.error("An unexpected error occurred during POST:", error);
    }

    return null;
  }
};
