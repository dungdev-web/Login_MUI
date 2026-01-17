import axios from "axios";

export const loginApi = (data) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.email === "admin@gmail.com" && data.password === "123456") {
        resolve({ token: "fake-jwt-token" });
      } else {
        reject({ message: "Sai email hoặc mật khẩu" });
      }
    }, 1500);
  });
};
export const registerApi = (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ message: "Đăng ký thành công" });
    }, 1500);
  });
}