import { useQuery } from "@tanstack/react-query";
import { getUsers, UsersResponse } from "@/src/api/users";

export const useUsers = (page: number, search: string) => {
   return useQuery<UsersResponse>({
      queryKey: ["users", page, search],
      queryFn: () => getUsers(page, search),
      placeholderData: (prev) => prev,
   });
};
