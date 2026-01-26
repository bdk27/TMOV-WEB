import { z } from "zod";

/*
  =========================
  規則
  =========================
*/

// Email 規則
export const emailRule = z.string().email("請輸入有效的 Email 格式");

// 密碼規則
export const passwordRule = z
  .string()
  .min(8, "密碼長度至少為 8 個字元")
  .max(12, "密碼長度不可超過 12 個字元");

// 手機規則 (台灣格式)
export const phoneRule = z
  .string()
  .refine(
    (val) => !val || /^09\d{8}$/.test(val),
    "手機號碼格式錯誤 (例: 0912345678)",
  )
  .optional();

// 修改密碼規則
export const newPasswordRule = z
  .string()
  .min(8, "密碼長度至少需 8 個字元")
  .regex(/[A-Za-z]/, "密碼需包含英文字母")
  .regex(/[0-9]/, "密碼需包含數字");

// 暱稱規則
export const displayNameRule = z
  .string()
  .min(1, "暱稱不能為空")
  .max(20, "暱稱不能超過 20 個字元");

/*
  =========================
  表單
  =========================
*/

// 登入表單
export const loginSchema = z.object({
  email: emailRule,
  password: passwordRule,
  rememberMe: z.boolean().optional(),
});

// 註冊表單
export const registerSchema = z.object({
  email: emailRule,
  password: passwordRule,
});

// 修改密碼表單
export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "請輸入目前密碼"),
    newPassword: newPasswordRule,
    confirmPassword: z.string().min(1, "請再次輸入新密碼"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "兩次輸入的密碼不一致",
    path: ["confirmPassword"],
  });

// 更新個人資料表單
export const profileSchema = z.object({
  displayName: displayNameRule,
  pictureUrl: z.string().optional(),
  gender: z.string().optional(),
  birthDate: z.string().optional(),
  phone: phoneRule,
  address: z.string().optional(),
});
