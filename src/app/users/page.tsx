"use client";

import {
   Box,
   Typography,
   TextField,
   CircularProgress,
   Alert,
   Paper,
   Table,
   TableHead,
   TableRow,
   TableCell,
   TableBody,
   TableContainer,
   Chip,
   Pagination,
} from "@mui/material";
import { useState } from "react";
import { useUsers } from "@/src/hooks/useUsers";
import { useDebounce } from "@/src/hooks/useDebounce";
import AuthGuard from "@/src/components/AuthGuard";

export default function UsersPage() {
   const [page, setPage] = useState(1);
   const [search, setSearch] = useState("");

   const debouncedSearch = useDebounce(search, 500);

   const { data, isLoading, isError } = useUsers(page, debouncedSearch);

   const PAGE_SIZE = 20;
   const totalPages = data ? Math.ceil(data.count / PAGE_SIZE) : 0;

   return (
      <AuthGuard>
         <Box p={4}>
            <Typography variant="h4" fontWeight={600} mb={3}>
               Users Management
            </Typography>

            <Paper sx={{ p: 3, mb: 3 }}>
               <TextField
                  label="Search users"
                  fullWidth
                  value={search}
                  onChange={(e) => {
                     setPage(1);
                     setSearch(e.target.value);
                  }}
               />
            </Paper>

            <Paper>
               {isLoading && (
                  <Box p={4} display="flex" justifyContent="center">
                     <CircularProgress />
                  </Box>
               )}

               {isError && (
                  <Box p={3}>
                     <Alert severity="error">
                        Failed to load users. Please try again.
                     </Alert>
                  </Box>
               )}

               {data && data.results.length === 0 && (
                  <Box p={3}>
                     <Alert severity="info">No users found.</Alert>
                  </Box>
               )}

               {data && data.results.length > 0 && (
                  <>
                     <TableContainer>
                        <Table>
                           <TableHead>
                              <TableRow>
                                 <TableCell>Username</TableCell>
                                 <TableCell>Email</TableCell>
                                 <TableCell>Full Name</TableCell>
                                 <TableCell>Role</TableCell>
                                 <TableCell>Status</TableCell>
                              </TableRow>
                           </TableHead>
                           <TableBody>
                              {data.results.map((user) => (
                                 <TableRow key={user.id}>
                                    <TableCell>{user.username}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                       {user.first_name} {user.last_name}
                                    </TableCell>
                                    <TableCell>
                                       <Chip
                                          label={user.profile.role}
                                          color={
                                             user.profile.role === "admin"
                                                ? "primary"
                                                : "default"
                                          }
                                       />
                                    </TableCell>
                                    <TableCell>
                                       <Chip
                                          label={
                                             user.is_active
                                                ? "Active"
                                                : "Inactive"
                                          }
                                          color={
                                             user.is_active
                                                ? "success"
                                                : "error"
                                          }
                                       />
                                    </TableCell>
                                 </TableRow>
                              ))}
                           </TableBody>
                        </Table>
                     </TableContainer>

                     <Box p={3} display="flex" justifyContent="center">
                        <Pagination
                           count={totalPages}
                           page={page}
                           onChange={(_, value) => setPage(value)}
                           color="primary"
                        />
                     </Box>
                  </>
               )}
            </Paper>
         </Box>
      </AuthGuard>
   );
}
