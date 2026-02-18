import api from "./axios";

export interface User {
   id: number;
   username: string;
   email: string;
   first_name: string;
   last_name: string;
   is_active: boolean;
   profile: {
      role: string;
   };
   theme: string;
   date_joined: string;
}

export interface UsersResponse {
   count: number;
   next: string | null;
   previous: string | null;
   results: User[];
}

export const getUsers = async (
   page: number,
   search: string,
): Promise<UsersResponse> => {
   const response = await api.get("/siem/api/v1/users/", {
      params: {
         page,
         page_size: 20,
         search,
      },
   });

   return response.data;
};
