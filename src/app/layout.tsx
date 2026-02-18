import "@/src/style/globals.css";
import MuiProvider from "../providers/MuiProvider";
import ReactQueryProvider from "../providers/ReactQueryProvider";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";

export default function RootLayout({
   children,
}: {
   children: React.ReactNode;
}) {
   return (
      <html lang="en">
         <body>
            <AppRouterCacheProvider>
               <ReactQueryProvider>
                  <MuiProvider>{children}</MuiProvider>
               </ReactQueryProvider>
            </AppRouterCacheProvider>
         </body>
      </html>
   );
}
