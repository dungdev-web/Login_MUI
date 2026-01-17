import * as yup from "yup";

export const registerSchema = yup.object({
  email: yup.string().email("Email không hợp lệ").required("Bắt buộc"),
  password: yup.string().min(6, "Tối thiểu 6 ký tự").required("Bắt buộc"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Mật khẩu không khớp")
    .required("Bắt buộc"),
});
