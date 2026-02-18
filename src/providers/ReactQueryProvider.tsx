"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState } from "react";

export default function ReactQueryProvider({
   children,
}: {
   children: ReactNode;
}) {
   // برای جلوگیری از ساخته شدن چندباره QueryClient در RSC
   const [queryClient] = useState(
      () =>
         new QueryClient({
            defaultOptions: {
               queries: {
                  retry: 1,
                  refetchOnWindowFocus: false,
                  staleTime: 60 * 1000, // 1 minute
               },
            },
         }),
   );

   return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
   );
}
