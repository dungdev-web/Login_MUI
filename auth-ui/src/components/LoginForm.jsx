import { useState } from "react";
import {
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Stack,
  Alert,
  Box,
  Paper,
  Typography,
  InputAdornment,
  IconButton,
  Divider,
  Avatar,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  LockOutlined,
  EmailOutlined,
  Google as GoogleIcon,
  GitHub as GitHubIcon,
} from "@mui/icons-material";
import AuthLayout from "../layouts/AuthLayout";
import { LoadingButton } from "@mui/lab";
import { loginSchema } from "../validators/login.schema";
import { loginApi } from "../api/auth.api";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

export default function LoginForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setError("");
    setLoading(true);

    try {
      const res = await loginApi(data);

      if (data.remember) {
        localStorage.setItem("token", res.token);
      }

      alert("Login thành công!");
    } catch (err) {
      setError(err.message || "Đăng nhập thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={3}>
          {/* Header với Avatar */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Avatar
              sx={{
                width: 56,
                height: 56,
                bgcolor: "primary.main",
                mb: 2,
                boxShadow: "0 4px 14px rgba(102, 126, 234, 0.4)",
              }}
            >
              <LockOutlined fontSize="large" />
            </Avatar>
            <Typography
              variant="h4"
              fontWeight={700}
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 0.5,
              }}
            >
              Chào mừng trở lại
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Đăng nhập để tiếp tục
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert
              severity="error"
              sx={{
                borderRadius: 2,
                animation: "slideIn 0.3s ease-out",
                "@keyframes slideIn": {
                  from: { opacity: 0, transform: "translateY(-10px)" },
                  to: { opacity: 1, transform: "translateY(0)" },
                },
              }}
            >
              {error}
            </Alert>
          )}

          {/* Email Field */}
          <TextField
            label="Email"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
            fullWidth
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailOutlined color="action" />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                transition: "all 0.3s",
                "&:hover": {
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                },
                "&.Mui-focused": {
                  boxShadow: "0 4px 16px rgba(102, 126, 234, 0.2)",
                },
              },
            }}
          />

          {/* Password Field */}
          <TextField
            label="Mật khẩu"
            type={showPassword ? "text" : "password"}
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
            fullWidth
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlined color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    size="small"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                transition: "all 0.3s",
                "&:hover": {
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                },
                "&.Mui-focused": {
                  boxShadow: "0 4px 16px rgba(102, 126, 234, 0.2)",
                },
              },
            }}
          />

          {/* Remember & Forgot Password */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  control={<Checkbox {...register("remember")} />}
  label="Ghi nhớ đăng nhập"
                  sx={{
                    color: "primary.main",
                    "&.Mui-checked": {
                      color: "primary.main",
                    },
                  }}
                />
              }
              label={
                <Typography variant="body2" color="text.secondary">
                  Ghi nhớ đăng nhập
                </Typography>
              }
            />
            <Button
              size="small"
              sx={{
                textTransform: "none",
                fontWeight: 600,
                color: "primary.main",
                "&:hover": {
                  background: "transparent",
                  textDecoration: "underline",
                },
              }}
            >
              Quên mật khẩu?
            </Button>
          </Box>

          {/* Submit Button */}
          <LoadingButton
            loading={loading}
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            sx={{
              borderRadius: 2,
              py: 1.5,
              textTransform: "none",
              fontSize: "1rem",
              fontWeight: 600,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              boxShadow: "0 4px 14px rgba(102, 126, 234, 0.4)",
              transition: "all 0.3s",
              "&:hover": {
                boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                transform: "translateY(-2px)",
              },
              "&:active": {
                transform: "translateY(0)",
              },
            }}
          >
            Đăng nhập
          </LoadingButton>

          {/* Divider */}
          <Divider sx={{ my: 2 }}>
            <Typography variant="body2" color="text.secondary">
              hoặc
            </Typography>
          </Divider>

          {/* Social Login Buttons */}
          <Stack spacing={2}>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<GoogleIcon />}
              sx={{
                borderRadius: 2,
                py: 1.2,
                textTransform: "none",
                borderColor: "divider",
                color: "text.primary",
                "&:hover": {
                  borderColor: "primary.main",
                  backgroundColor: "rgba(102, 126, 234, 0.04)",
                },
              }}
            >
              Đăng nhập với Google
            </Button>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<GitHubIcon />}
              sx={{
                borderRadius: 2,
                py: 1.2,
                textTransform: "none",
                borderColor: "divider",
                color: "text.primary",
                "&:hover": {
                  borderColor: "text.primary",
                  backgroundColor: "rgba(0, 0, 0, 0.04)",
                },
              }}
            >
              Đăng nhập với GitHub
            </Button>
          </Stack>

          {/* Sign Up Link */}
          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Chưa có tài khoản?{" "}
              <Button
                size="small"
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  color: "primary.main",
                  "&:hover": {
                    background: "transparent",
                    textDecoration: "underline",
                  },
                }}
              >
                Đăng ký ngay
              </Button>
            </Typography>
          </Box>
        </Stack>
      </form>
    </AuthLayout>
  );
}
