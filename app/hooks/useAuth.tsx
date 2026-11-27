import { useQuery, useMutation } from "@tanstack/react-query";
import {
  refresh,
  login,
  logout,
  loginWithGoogle,
  register,
  registerWithGoogle,
  verify,
  forgot,
  reset,
} from "../lib/auth";
import { setAccessToken } from "../lib/token";

// app/hooks/useAuth.ts
const REFRESH_MARGIN_MS = 60_000; // refresh 1 min before expiry

function msUntilRefresh(accessToken?: string): number | false {
  if (!accessToken) return false;
  try {
    const payload = JSON.parse(
      atob(accessToken.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")),
    );
    const ms = payload.exp * 1000 - Date.now() - REFRESH_MARGIN_MS;
    return Math.max(ms, 5_000); // never hammer the endpoint
  } catch {
    return 1000 * 60 * 10; // not a JWT / no exp → fall back to 10 min
  }
}

export const useRefresh = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: refresh,
    retry: false,
    refetchInterval: (query) => msUntilRefresh(query.state.data?.accessToken),
    refetchIntervalInBackground: true,
    refetchOnWindowFocus: true, // laptop sleep / idle tab: recheck on return
    refetchOnReconnect: true,
  });
};

export const useLogin = () => {
  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      const accessToken = data.accessToken;
      setAccessToken(accessToken);
    },
    retry: false,
  });
};

export const useVerify = () => {
  return useMutation({
    mutationFn: verify,
    retry: false,
  });
};

export const useLoginWithGoogle = () => {
  return useMutation({
    mutationFn: loginWithGoogle,
    onSuccess: (data) => {
      const accessToken = data.accessToken;
      setAccessToken(accessToken);
    },
    retry: false,
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: register,
    retry: false,
  });
};

export const useRegisterWithGoogle = () => {
  return useMutation({
    mutationFn: registerWithGoogle,
    retry: false,
  });
};

export const useLogout = () => {
  return useMutation({
    mutationFn: logout,
    onSuccess: () => setAccessToken(null),
  });
};

export const useForgot = () => {
  return useMutation({
    mutationFn: forgot,
    retry: false,
  });
};

export const useReset = () => {
  return useMutation({
    mutationFn: reset,
    retry: false,
  });
};
