import { useState } from "react";
import {
  Stack,
  TextField,
  Alert,
  Box,
  Typography,
  InputAdornment,
  IconButton,
  Avatar,
  Chip,
  Fade,
  LinearProgress,
  Divider,
  Button,
  Link,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  EmailOutlined,
  LockOutlined,
  PersonAddOutlined,
  CheckCircle,
  Cancel,
  ArrowForward,
  VerifiedUserOutlined,
  SecurityOutlined,
  Google as GoogleIcon,
  GitHub as GitHubIcon,
} from "@mui/icons-material";
import { LoadingButton } from "@mui/lab";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../validators/register.schema";
import { Link as RouterLink } from "react-router-dom";
import { registerApi } from "../api/auth.api";
export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(registerSchema),
  });

  const password = watch("password", "");
  const confirmPassword = watch("confirmPassword", "");

  // Password strength calculator
  const calculatePasswordStrength = (pwd) => {
    let strength = 0;
    if (pwd.length >= 6) strength += 25;
    if (pwd.length >= 8) strength += 25;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength += 25;
    if (/[0-9]/.test(pwd)) strength += 15;
    if (/[^a-zA-Z0-9]/.test(pwd)) strength += 10;
    return Math.min(strength, 100);
  };

  const passwordStrength = calculatePasswordStrength(password);

  const getStrengthColor = () => {
    if (passwordStrength < 40) return "error";
    if (passwordStrength < 70) return "warning";
    return "success";
  };

  const getStrengthLabel = () => {
    if (passwordStrength < 40) return "Yếu";
    if (passwordStrength < 70) return "Trung bình";
    return "Mạnh";
  };

  const onSubmit = async (data) => {
    try {
      const response = await registerApi(data);
      alert(response.message);
    } catch (error) {
      alert(error.message || "Đã xảy ra lỗi");
    }
  };
  <Alert severity="error" sx={{ mb: 2 }}>
    {errors.apiError?.message}
  </Alert>;
  return (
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
              <Box sx={{ position: "relative", mb: 3 }}>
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
                      "radial-gradient(circle, rgba(236, 64, 122, 0.3) 0%, transparent 70%)",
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
                      "linear-gradient(135deg, #ec407a 0%, #ff6090 100%)",
                    boxShadow:
                      "0 8px 24px rgba(236, 64, 122, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.2)",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <PersonAddOutlined sx={{ fontSize: 36, color: "white" }} />
                </Avatar>
              </Box>

              <Typography
                variant="h4"
                fontWeight={800}
                sx={{
                  background:
                    "linear-gradient(135deg, #ec407a 0%, #ff6090 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  mb: 0.5,
                  letterSpacing: "-0.5px",
                  textAlign: "center",
                }}
              >
                Tạo Tài Khoản
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "rgba(255, 255, 255, 0.6)" }}
              >
                Đăng ký để bắt đầu hành trình
              </Typography>

              {/* Premium Badge */}
              <Box sx={{ position: "absolute", top: 20, right: 20 }}>
                <Chip
                  icon={
                    <VerifiedUserOutlined
                      sx={{ fontSize: 16, color: "#ec407a !important" }}
                    />
                  }
                  label="Free Forever"
                  size="small"
                  sx={{
                    background: "rgba(236, 64, 122, 0.2)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(236, 64, 122, 0.3)",
                    color: "#ec407a",
                    fontWeight: 600,
                    fontSize: 11,
                  }}
                />
              </Box>
            </Box>
          </Fade>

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
                            ? "#ec407a"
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
                    borderColor: "rgba(236, 64, 122, 0.5)",
                    boxShadow: "0 0 20px rgba(236, 64, 122, 0.2)",
                  },
                  "&.Mui-focused": {
                    background: "rgba(255, 255, 255, 0.08)",
                    boxShadow:
                      "0 0 30px rgba(236, 64, 122, 0.3), inset 0 1px 3px rgba(236, 64, 122, 0.2)",
                    "& fieldset": {
                      borderColor: "#ec407a",
                      borderWidth: "2px",
                    },
                  },
                },
                "& .MuiInputLabel-root": {
                  color: "rgba(255, 255, 255, 0.6)",
                  "&.Mui-focused": {
                    color: "#ec407a",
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
                    "radial-gradient(circle at center, rgba(236, 64, 122, 0.1) 0%, transparent 70%)",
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
                            ? "#ec407a"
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
                          color: "#ec407a",
                          background: "rgba(236, 64, 122, 0.1)",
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
                    borderColor: "rgba(236, 64, 122, 0.5)",
                    boxShadow: "0 0 20px rgba(236, 64, 122, 0.2)",
                  },
                  "&.Mui-focused": {
                    background: "rgba(255, 255, 255, 0.08)",
                    boxShadow:
                      "0 0 30px rgba(236, 64, 122, 0.3), inset 0 1px 3px rgba(236, 64, 122, 0.2)",
                    "& fieldset": {
                      borderColor: "#ec407a",
                      borderWidth: "2px",
                    },
                  },
                },
                "& .MuiInputLabel-root": {
                  color: "rgba(255, 255, 255, 0.6)",
                  "&.Mui-focused": {
                    color: "#ec407a",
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
                    "radial-gradient(circle at center, rgba(236, 64, 122, 0.1) 0%, transparent 70%)",
                  animation: "fieldGlow 1.5s ease-in-out infinite",
                }}
              />
            )}
          </Box>

          {/* Password Strength Indicator */}
          {password && (
            <Box sx={{ mt: -1 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255, 255, 255, 0.6)" }}
                >
                  Độ mạnh mật khẩu
                </Typography>
                <Chip
                  label={getStrengthLabel()}
                  size="small"
                  color={getStrengthColor()}
                  sx={{ height: 20, fontSize: 11, fontWeight: 600 }}
                />
              </Box>
              <LinearProgress
                variant="determinate"
                value={passwordStrength}
                color={getStrengthColor()}
                sx={{
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 3,
                  },
                }}
              />
            </Box>
          )}

          {/* Confirm Password Field */}
          <Box sx={{ position: "relative" }}>
            <TextField
              label="Xác nhận mật khẩu"
              type={showConfirmPassword ? "text" : "password"}
              {...register("confirmPassword")}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
              fullWidth
              variant="outlined"
              onFocus={() => setFocusedField("confirmPassword")}
              onBlur={() => setFocusedField(null)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    {confirmPassword && password === confirmPassword ? (
                      <CheckCircle sx={{ color: "#4caf50" }} />
                    ) : confirmPassword ? (
                      <Cancel sx={{ color: "#f44336" }} />
                    ) : (
                      <LockOutlined
                        sx={{
                          color:
                            focusedField === "confirmPassword"
                              ? "#ec407a"
                              : "rgba(255, 255, 255, 0.5)",
                          transition: "color 0.3s",
                        }}
                      />
                    )}
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      edge="end"
                      size="small"
                      sx={{
                        color: "rgba(255, 255, 255, 0.5)",
                        "&:hover": {
                          color: "#ec407a",
                          background: "rgba(236, 64, 122, 0.1)",
                        },
                      }}
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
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
                    borderColor: "rgba(236, 64, 122, 0.5)",
                    boxShadow: "0 0 20px rgba(236, 64, 122, 0.2)",
                  },
                  "&.Mui-focused": {
                    background: "rgba(255, 255, 255, 0.08)",
                    boxShadow:
                      "0 0 30px rgba(236, 64, 122, 0.3), inset 0 1px 3px rgba(236, 64, 122, 0.2)",
                    "& fieldset": {
                      borderColor: "#ec407a",
                      borderWidth: "2px",
                    },
                  },
                },
                "& .MuiInputLabel-root": {
                  color: "rgba(255, 255, 255, 0.6)",
                  "&.Mui-focused": {
                    color: "#ec407a",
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
            {focusedField === "confirmPassword" && (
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
                    "radial-gradient(circle at center, rgba(236, 64, 122, 0.1) 0%, transparent 70%)",
                  animation: "fieldGlow 1.5s ease-in-out infinite",
                }}
              />
            )}
          </Box>

          {/* Password Requirements */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              background: "rgba(236, 64, 122, 0.05)",
              border: "1px solid rgba(236, 64, 122, 0.1)",
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: "rgba(255, 255, 255, 0.6)",
                fontWeight: 600,
                display: "block",
                mb: 1,
              }}
            >
              Yêu cầu mật khẩu:
            </Typography>
            <Stack spacing={0.5}>
              <Typography
                variant="caption"
                sx={{
                  color:
                    password.length >= 6
                      ? "#4caf50"
                      : "rgba(255, 255, 255, 0.5)",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                {password.length >= 6 ? "✓" : "○"} Tối thiểu 6 ký tự
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color:
                    /[a-z]/.test(password) && /[A-Z]/.test(password)
                      ? "#4caf50"
                      : "rgba(255, 255, 255, 0.5)",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                {/[a-z]/.test(password) && /[A-Z]/.test(password) ? "✓" : "○"}{" "}
                Chữ hoa và chữ thường
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: /[0-9]/.test(password)
                    ? "#4caf50"
                    : "rgba(255, 255, 255, 0.5)",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                {/[0-9]/.test(password) ? "✓" : "○"} Ít nhất một số
              </Typography>
            </Stack>
          </Box>

          {/* Submit Button */}
          <LoadingButton
            loading={isSubmitting}
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            endIcon={!isSubmitting && <ArrowForward />}
            sx={{
              borderRadius: 2,
              py: 1.8,
              textTransform: "none",
              fontSize: "1.05rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #ec407a 0%, #ff6090 100%)",
              boxShadow:
                "0 8px 24px rgba(236, 64, 122, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.2)",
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
                  "0 12px 32px rgba(236, 64, 122, 0.6), inset 0 2px 6px rgba(255, 255, 255, 0.3)",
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
            Đăng ký ngay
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
              background: "rgba(236, 64, 122, 0.05)",
              border: "1px solid rgba(236, 64, 122, 0.1)",
            }}
          >
            <SecurityOutlined sx={{ fontSize: 18, color: "#ec407a" }} />
            <Typography
              variant="caption"
              sx={{ color: "rgba(255, 255, 255, 0.6)" }}
            >
              Thông tin của bạn được bảo mật và mã hóa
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
              hoặc đăng ký với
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

          {/* Sign In Link */}
          <Link
            component={RouterLink}
            to="/login"
            style={{ textDecoration: "none" }}
          >
            <Box sx={{ textAlign: "center", mt: 1 }}>
              <Typography
                variant="body2"
                sx={{ color: "rgba(255, 255, 255, 0.6)" }}
              >
                Đã có tài khoản?{" "}
                <Button
                  size="small"
                  sx={{
                    textTransform: "none",
                    fontWeight: 700,
                    color: "#ec407a",
                    "&:hover": {
                      background: "rgba(236, 64, 122, 0.1)",
                      textDecoration: "underline",
                    },
                  }}
                >
                  Đăng nhập
                </Button>
              </Typography>
            </Box>
          </Link>
        </Stack>
      </form>
    </Box>
  );
}
