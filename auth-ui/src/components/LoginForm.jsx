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
  Chip,
  Fade,
  Slide,
  useTheme,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  LockOutlined,
  EmailOutlined,
  Google as GoogleIcon,
  GitHub as GitHubIcon,
  ArrowForward,
  SecurityOutlined,
  VerifiedUserOutlined,
} from "@mui/icons-material";
import { LoadingButton } from "@mui/lab";
import { loginSchema } from "../validators/login.schema";
import { loginApi } from "../api/auth.api";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link as RouterLink } from "react-router-dom";
import { Link } from "@mui/material";
import { toast } from "sonner";

export default function LoginForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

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

  const toastId = toast.loading("Đang đăng nhập...");

  try {
    const res = await loginApi(data);

    if (data.remember) {
      localStorage.setItem("token", res.token);
    }

    toast.success("Đăng nhập thành công 🎉", {
      id: toastId,
      description: "Chào mừng bạn quay trở lại!",
    });

  } catch (err) {
    toast.error("Đăng nhập thất bại", {
      id: toastId,
      description: err.message || "Sai email hoặc mật khẩu",
    });
  } finally {
    setLoading(false);
  }
};


  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(0, 173, 181, 0.15) 0%, transparent 70%)",
          top: "-250px",
          right: "-250px",
          borderRadius: "50%",
          animation: "pulse 4s ease-in-out infinite",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(236, 64, 122, 0.15) 0%, transparent 70%)",
          bottom: "-200px",
          left: "-200px",
          borderRadius: "50%",
          animation: "pulse 4s ease-in-out infinite 2s",
        },
        "@keyframes pulse": {
          "0%, 100%": { transform: "scale(1)", opacity: 0.5 },
          "50%": { transform: "scale(1.1)", opacity: 0.8 },
        },
      }}
    >
      <Slide direction="up" in timeout={600}>
        <Paper
          elevation={24}
          sx={{
            maxWidth: 480,
            width: "100%",
            borderRadius: 4,
            overflow: "hidden",
            background: "rgba(255, 255, 255, 0.03)",
            backdropFilter: "blur(40px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow:
              "0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Animated Border Gradient */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "4px",
              background:
                "linear-gradient(90deg, #00adb5 0%, #ec407a 50%, #00adb5 100%)",
              backgroundSize: "200% 100%",
              animation: "borderMove 3s linear infinite",
              "@keyframes borderMove": {
                "0%": { backgroundPosition: "0% 0%" },
                "100%": { backgroundPosition: "200% 0%" },
              },
            }}
          />

          {/* Premium Badge */}
          <Box sx={{ position: "absolute", top: 20, right: 20, zIndex: 2 }}>
            <Chip
              icon={
                <VerifiedUserOutlined
                  sx={{ fontSize: 16, color: "#00adb5 !important" }}
                />
              }
              label="Secured"
              size="small"
              sx={{
                background: "rgba(0, 173, 181, 0.2)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(0, 173, 181, 0.3)",
                color: "#00adb5",
                fontWeight: 600,
                fontSize: 11,
              }}
            />
          </Box>

          <Box sx={{ p: 5 }}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={3}>
                {/* Header */}
                <Fade in timeout={800}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      mb: 1,
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        mb: 3,
                      }}
                    >
                      {/* Glow Effect */}
                      <Box
                        sx={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          width: "100px",
                          height: "100px",
                          background:
                            "radial-gradient(circle, rgba(0, 173, 181, 0.3) 0%, transparent 70%)",
                          borderRadius: "50%",
                          animation: "glow 2s ease-in-out infinite",
                          "@keyframes glow": {
                            "0%, 100%": {
                              opacity: 0.5,
                              transform: "translate(-50%, -50%) scale(1)",
                            },
                            "50%": {
                              opacity: 1,
                              transform: "translate(-50%, -50%) scale(1.1)",
                            },
                          },
                        }}
                      />
                      <Avatar
                        sx={{
                          width: 72,
                          height: 72,
                          background:
                            "linear-gradient(135deg, #00adb5 0%, #00d4ff 100%)",
                          boxShadow:
                            "0 8px 24px rgba(0, 173, 181, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.2)",
                          position: "relative",
                          zIndex: 1,
                        }}
                      >
                        <LockOutlined sx={{ fontSize: 36, color: "white" }} />
                      </Avatar>
                    </Box>

                    <Typography
                      variant="h4"
                      fontWeight={800}
                      sx={{
                        background:
                          "linear-gradient(135deg, #00adb5 0%, #00d4ff 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        mb: 0.5,
                        letterSpacing: "-0.5px",
                        textAlign: "center",
                      }}
                    >
                      Welcome Back
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "rgba(255, 255, 255, 0.6)" }}
                    >
                      Đăng nhập để tiếp tục hành trình
                    </Typography>
                  </Box>
                </Fade>

                {/* Error Alert */}
                {error && (
                  <Slide direction="down" in timeout={300}>
                    <Alert
                      severity="error"
                      sx={{
                        borderRadius: 2,
                        background: "rgba(211, 47, 47, 0.1)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(211, 47, 47, 0.3)",
                        color: "#ff6b6b",
                        "& .MuiAlert-icon": {
                          color: "#ff6b6b",
                        },
                      }}
                    >
                      {error}
                    </Alert>
                  </Slide>
                )}

                {/* Email Field */}
                <Box sx={{ position: "relative" }}>
                  <TextField
                    label="Email Address"
                    {...register("email")}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    fullWidth
                    variant="outlined"
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailOutlined
                            sx={{
                              color:
                                focusedField === "email"
                                  ? "#00adb5"
                                  : "rgba(255, 255, 255, 0.5)",
                              transition: "color 0.3s",
                            }}
                          />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        background: "rgba(255, 255, 255, 0.05)",
                        backdropFilter: "blur(10px)",
                        transition: "all 0.3s",
                        "& fieldset": {
                          borderColor: "rgba(255, 255, 255, 0.1)",
                          transition: "all 0.3s",
                        },
                        "&:hover fieldset": {
                          borderColor: "rgba(0, 173, 181, 0.5)",
                          boxShadow: "0 0 20px rgba(0, 173, 181, 0.2)",
                        },
                        "&.Mui-focused": {
                          background: "rgba(255, 255, 255, 0.08)",
                          boxShadow:
                            "0 0 30px rgba(0, 173, 181, 0.3), inset 0 1px 3px rgba(0, 173, 181, 0.2)",
                          "& fieldset": {
                            borderColor: "#00adb5",
                            borderWidth: "2px",
                          },
                        },
                      },
                      "& .MuiInputLabel-root": {
                        color: "rgba(255, 255, 255, 0.6)",
                        "&.Mui-focused": {
                          color: "#00adb5",
                        },
                      },
                      "& .MuiOutlinedInput-input": {
                        color: "white",
                      },
                      "& .MuiFormHelperText-root": {
                        color: "#ff6b6b",
                      },
                    }}
                  />
                  {focusedField === "email" && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderRadius: 2,
                        pointerEvents: "none",
                        background:
                          "radial-gradient(circle at center, rgba(0, 173, 181, 0.1) 0%, transparent 70%)",
                        animation: "fieldGlow 1.5s ease-in-out infinite",
                        "@keyframes fieldGlow": {
                          "0%, 100%": { opacity: 0.5 },
                          "50%": { opacity: 1 },
                        },
                      }}
                    />
                  )}
                </Box>

                {/* Password Field */}
                <Box sx={{ position: "relative" }}>
                  <TextField
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    fullWidth
                    variant="outlined"
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockOutlined
                            sx={{
                              color:
                                focusedField === "password"
                                  ? "#00adb5"
                                  : "rgba(255, 255, 255, 0.5)",
                              transition: "color 0.3s",
                            }}
                          />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            size="small"
                            sx={{
                              color: "rgba(255, 255, 255, 0.5)",
                              "&:hover": {
                                color: "#00adb5",
                                background: "rgba(0, 173, 181, 0.1)",
                              },
                            }}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        background: "rgba(255, 255, 255, 0.05)",
                        backdropFilter: "blur(10px)",
                        transition: "all 0.3s",
                        "& fieldset": {
                          borderColor: "rgba(255, 255, 255, 0.1)",
                          transition: "all 0.3s",
                        },
                        "&:hover fieldset": {
                          borderColor: "rgba(0, 173, 181, 0.5)",
                          boxShadow: "0 0 20px rgba(0, 173, 181, 0.2)",
                        },
                        "&.Mui-focused": {
                          background: "rgba(255, 255, 255, 0.08)",
                          boxShadow:
                            "0 0 30px rgba(0, 173, 181, 0.3), inset 0 1px 3px rgba(0, 173, 181, 0.2)",
                          "& fieldset": {
                            borderColor: "#00adb5",
                            borderWidth: "2px",
                          },
                        },
                      },
                      "& .MuiInputLabel-root": {
                        color: "rgba(255, 255, 255, 0.6)",
                        "&.Mui-focused": {
                          color: "#00adb5",
                        },
                      },
                      "& .MuiOutlinedInput-input": {
                        color: "white",
                      },
                      "& .MuiFormHelperText-root": {
                        color: "#ff6b6b",
                      },
                    }}
                  />
                  {focusedField === "password" && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderRadius: 2,
                        pointerEvents: "none",
                        background:
                          "radial-gradient(circle at center, rgba(0, 173, 181, 0.1) 0%, transparent 70%)",
                        animation: "fieldGlow 1.5s ease-in-out infinite",
                      }}
                    />
                  )}
                </Box>

                {/* Remember & Forgot */}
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
                        {...register("remember")}
                        sx={{
                          color: "rgba(255, 255, 255, 0.3)",
                          "&.Mui-checked": {
                            color: "#00adb5",
                          },
                          "&:hover": {
                            background: "rgba(0, 173, 181, 0.1)",
                          },
                        }}
                      />
                    }
                    label={
                      <Typography
                        variant="body2"
                        sx={{ color: "rgba(255, 255, 255, 0.7)" }}
                      >
                        Ghi nhớ đăng nhập
                      </Typography>
                    }
                  />
                  <Button
                    size="small"
                    sx={{
                      textTransform: "none",
                      fontWeight: 600,
                      color: "#00adb5",
                      "&:hover": {
                        background: "rgba(0, 173, 181, 0.1)",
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
                  endIcon={!loading && <ArrowForward />}
                  sx={{
                    borderRadius: 2,
                    py: 1.8,
                    textTransform: "none",
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    background:
                      "linear-gradient(135deg, #00adb5 0%, #00d4ff 100%)",
                    boxShadow:
                      "0 8px 24px rgba(0, 173, 181, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.2)",
                    position: "relative",
                    overflow: "hidden",
                    transition: "all 0.3s",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: "-100%",
                      width: "100%",
                      height: "100%",
                      background:
                        "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
                      transition: "left 0.5s",
                    },
                    "&:hover": {
                      boxShadow:
                        "0 12px 32px rgba(0, 173, 181, 0.6), inset 0 2px 6px rgba(255, 255, 255, 0.3)",
                      transform: "translateY(-3px)",
                      "&::before": {
                        left: "100%",
                      },
                    },
                    "&:active": {
                      transform: "translateY(-1px)",
                    },
                  }}
                >
                  Đăng nhập
                </LoadingButton>

                {/* Security Info */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1,
                    p: 2,
                    borderRadius: 2,
                    background: "rgba(0, 173, 181, 0.05)",
                    border: "1px solid rgba(0, 173, 181, 0.1)",
                  }}
                >
                  <SecurityOutlined sx={{ fontSize: 18, color: "#00adb5" }} />
                  <Typography
                    variant="caption"
                    sx={{ color: "rgba(255, 255, 255, 0.6)" }}
                  >
                    Kết nối được mã hóa và bảo mật bởi SSL
                  </Typography>
                </Box>

                {/* Divider */}
                <Divider
                  sx={{
                    my: 1,
                    "&::before, &::after": {
                      borderColor: "rgba(255, 255, 255, 0.1)",
                    },
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255, 255, 255, 0.5)", fontWeight: 500 }}
                  >
                    hoặc tiếp tục với
                  </Typography>
                </Divider>

                {/* Social Login */}
                <Stack direction="row" spacing={2}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<GoogleIcon />}
                    sx={{
                      borderRadius: 2,
                      py: 1.3,
                      textTransform: "none",
                      fontWeight: 600,
                      background: "rgba(255, 255, 255, 0.03)",
                      backdropFilter: "blur(10px)",
                      borderColor: "rgba(255, 255, 255, 0.1)",
                      color: "white",
                      transition: "all 0.3s",
                      "&:hover": {
                        borderColor: "#ea4335",
                        background: "rgba(234, 67, 53, 0.1)",
                        boxShadow: "0 4px 16px rgba(234, 67, 53, 0.3)",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    Google
                  </Button>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<GitHubIcon />}
                    sx={{
                      borderRadius: 2,
                      py: 1.3,
                      textTransform: "none",
                      fontWeight: 600,
                      background: "rgba(255, 255, 255, 0.03)",
                      backdropFilter: "blur(10px)",
                      borderColor: "rgba(255, 255, 255, 0.1)",
                      color: "white",
                      transition: "all 0.3s",
                      "&:hover": {
                        borderColor: "white",
                        background: "rgba(255, 255, 255, 0.1)",
                        boxShadow: "0 4px 16px rgba(255, 255, 255, 0.2)",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    GitHub
                  </Button>
                </Stack>

                {/* Sign Up Link */}
                <Link
                  component={RouterLink}
                  to="/register"
                  style={{ textDecoration: "none" }}
                >
                  <Box sx={{ textAlign: "center", mt: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{ color: "rgba(255, 255, 255, 0.6)" }}
                    >
                      Chưa có tài khoản?{" "}
                      <Button
                        size="small"
                        sx={{
                          textTransform: "none",
                          fontWeight: 700,
                          color: "#00adb5",
                          "&:hover": {
                            background: "rgba(0, 173, 181, 0.1)",
                            textDecoration: "underline",
                          },
                        }}
                      >
                        Đăng ký ngay
                      </Button>
                    </Typography>
                  </Box>
                </Link>
              </Stack>
            </form>
          </Box>

          {/* Bottom Gradient */}
          <Box
            sx={{
              height: 6,
              background:
                "linear-gradient(90deg, #00adb5 0%, #ec407a 50%, #00adb5 100%)",
              backgroundSize: "200% 100%",
              animation: "borderMove 3s linear infinite",
            }}
          />
        </Paper>
      </Slide>
    </Box>
  );
}
