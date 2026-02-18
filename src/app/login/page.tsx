"use client";

import {
   Box,
   Button,
   TextField,
   Typography,
   Alert,
   CircularProgress,
   Paper,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { login } from "@/src/api/auth";

interface LoginForm {
   username: string;
   password: string;
}

export default function LoginPage() {
   const router = useRouter();
   const [error, setError] = useState<string | null>(null);
   const [loading, setLoading] = useState(false);

   const {
      register,
      handleSubmit,
      formState: { errors },
   } = useForm<LoginForm>();

   const onSubmit = async (data: LoginForm) => {
      setError(null);
      setLoading(true);
      console.log(data);

      try {
         const res = await login(data);
         console.log(res);
         localStorage.setItem("access_token", res.access);
         localStorage.setItem("refresh_token", res.refresh);

         router.push("/users");
      } catch (err: any) {
         if (
            err.response?.status === 401 &&
            err.response.data?.detail === "password_expired"
         ) {
            router.push("/change-password");
            return;
         } else if (err.response?.status === 403) {
            const { locked_until, locked_for_minutes } = err.response.data;
            setError(
               `Account locked until ${locked_until}. Try again in ${locked_for_minutes} minutes.`,
            );
         } else if (err.response?.status === 401) {
            setError("Invalid username or password.");
         } else {
            setError("Unexpected error occurred. Please try again.");
         }
      } finally {
         setLoading(false);
      }
   };

   return (
      <Box
         minHeight="100vh"
         display="flex"
         alignItems="center"
         justifyContent="center"
         sx={{
            background: "linear-gradient(135deg, #e3f2fd 0%, #f5f5f5 100%)",
         }}
      >
         <Paper
            elevation={6}
            sx={{
               p: 5,
               width: 400,
               borderRadius: 3,
            }}
         >
            <Typography variant="h4" fontWeight={600} mb={1}>
               Welcome
            </Typography>

            <Typography variant="body2" color="text.secondary" mb={3}>
               Please sign in to continue
            </Typography>

            {error && (
               <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
               </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
               <TextField
                  label="Username"
                  fullWidth
                  margin="normal"
                  {...register("username", {
                     required: "Username is required",
                  })}
                  error={!!errors.username}
                  helperText={errors.username?.message}
               />

               <TextField
                  label="Password"
                  type="password"
                  fullWidth
                  margin="normal"
                  {...register("password", {
                     required: "Password is required",
                  })}
                  error={!!errors.password}
                  helperText={errors.password?.message}
               />

               <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  sx={{ mt: 3, borderRadius: 2 }}
                  disabled={loading}
               >
                  {loading ? <CircularProgress size={24} /> : "Sign In"}
               </Button>
            </Box>
         </Paper>
      </Box>
   );
}
