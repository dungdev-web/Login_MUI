import * as yup from "yup";

export const loginSchema = yup.object({
  email: yup.string().email("Email không hợp lệ").required("Bắt buộc nhập email"),
  password: yup.string().min(6, "Tối thiểu 6 ký tự").required("Bắt buộc nhập mật khẩu"),
});
