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
import { useState } from "react";
import { useRouter } from "next/navigation";
import { changePassword } from "@/src/api/auth";

interface ChangePasswordForm {
   current_password: string;
   new_password: string;
   confirm_password: string;
}

export default function ChangePasswordPage() {
   const router = useRouter();
   const [error, setError] = useState<string | null>(null);
   const [success, setSuccess] = useState<string | null>(null);
   const [loading, setLoading] = useState(false);

   const {
      register,
      handleSubmit,
      watch,
      formState: { errors },
   } = useForm<ChangePasswordForm>();

   const newPassword = watch("new_password");

   const onSubmit = async (data: ChangePasswordForm) => {
      setError(null);
      setSuccess(null);
      setLoading(true);

      try {
         await changePassword(data);
         setSuccess("Password changed successfully.");

         setTimeout(() => {
            router.push("/users");
         }, 1500);
      } catch (err: any) {
         if (err.response?.status === 400) {
            const data = err.response.data;
            if (data.current_password) {
               setError("Current password is incorrect.");
            } else if (data.new_password) {
               setError("New password does not meet security requirements.");
            } else if (data.confirm_password) {
               setError("Passwords do not match.");
            } else {
               setError("Validation error.");
            }
         } else if (err.response?.status === 401) {
            setError("Session expired. Please login again.");
            localStorage.clear();
            router.push("/login");
         } else {
            setError("Unexpected error occurred.");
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
               width: 420,
               borderRadius: 3,
            }}
         >
            <Typography variant="h4" fontWeight={600} mb={1}>
               Change Password
            </Typography>

            <Typography variant="body2" color="text.secondary" mb={3}>
               Your password has expired. Please set a new one.
            </Typography>

            {error && (
               <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
               </Alert>
            )}

            {success && (
               <Alert severity="success" sx={{ mb: 2 }}>
                  {success}
               </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
               <TextField
                  label="Current Password"
                  type="password"
                  fullWidth
                  margin="normal"
                  {...register("current_password", {
                     required: "Current password is required",
                  })}
                  error={!!errors.current_password}
                  helperText={errors.current_password?.message}
               />

               <TextField
                  label="New Password"
                  type="password"
                  fullWidth
                  margin="normal"
                  {...register("new_password", {
                     required: "New password is required",
                     minLength: {
                        value: 8,
                        message: "Minimum 8 characters required",
                     },
                  })}
                  error={!!errors.new_password}
                  helperText={errors.new_password?.message}
               />

               <TextField
                  label="Confirm New Password"
                  type="password"
                  fullWidth
                  margin="normal"
                  {...register("confirm_password", {
                     required: "Please confirm your password",
                     validate: (value) =>
                        value === newPassword || "Passwords do not match",
                  })}
                  error={!!errors.confirm_password}
                  helperText={errors.confirm_password?.message}
               />

               <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  sx={{ mt: 3, borderRadius: 2 }}
                  disabled={loading}
               >
                  {loading ? <CircularProgress size={24} /> : "Update Password"}
               </Button>
            </Box>
         </Paper>
      </Box>
   );
}
