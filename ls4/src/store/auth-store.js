import { useMutation } from "@tanstack/react-query";
import { message } from "antd";
import { useNavigate } from "react-router-dom";
import { $mainApi } from "../api/axios";

const getAccessToken = (data) => {
  return data?.accessToken || data?.token || data?.data?.accessToken || data?.data?.token;
};

const saveTokenAndRedirect = (data, navigate) => {
  const accessToken = getAccessToken(data);

  if (!accessToken) {
    message.warning("Сервер не вернул токен авторизации");
    return;
  }

  localStorage.setItem("accessToken", accessToken);
  window.dispatchEvent(new Event("auth-change"));
  navigate("/");
};

const getErrorMessage = (error, fallback) => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    fallback
  );
};

export const useLoginMutation = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (payload) => {
      const { data } = await $mainApi.post("/auth/sign-in", payload);
      return data;
    },
    onSuccess: (data) => {
      message.success("Вы вошли в аккаунт");
      saveTokenAndRedirect(data, navigate);
    },
    onError: (error) => {
      message.error(getErrorMessage(error, "Не удалось войти в аккаунт"));
    },
  });
};

export const useRegisterMutation = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (payload) => {
      const { data } = await $mainApi.post("/auth/sign-up", payload);
      return data;
    },
    onSuccess: (data) => {
      message.success("Аккаунт создан");
      saveTokenAndRedirect(data, navigate);
    },
    onError: (error) => {
      message.error(getErrorMessage(error, "Не удалось зарегистрироваться"));
    },
  });
};
