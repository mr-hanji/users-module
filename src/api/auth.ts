import api from "./axios";

export interface LoginPayload {
   username: string;
   password: string;
}

export interface ChangePasswordPayload {
   current_password: string;
   new_password: string;
   confirm_password: string;
}

export const login = async (data: LoginPayload) => {
   const response = await api.post("/siem/api/v1/auth/token/", data);
   return response.data;
};

export const changePassword = async (data: ChangePasswordPayload) => {
   const response = await api.post(
      "/siem/api/v1/auth/password/change-with-token/",
      data,
   );
   return response.data;
};
