import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/lib/types/api.types";
import type {
  RedeemPayload,
  SessionData,
  TrialSummary,
} from "@/lib/types/session.types";
import {
  API_AUTH_GOOGLE,
  API_AUTH_LOGOUT,
  API_AUTH_ME,
  API_AUTH_PROVIDERS,
  API_AUTH_REDEEM,
  API_AUTH_TRIAL,
} from "@/routes";

export const redeemToken = async (
  payload: RedeemPayload,
): Promise<ApiResponse<SessionData>> => {
  const res = await axiosInstance.post(API_AUTH_REDEEM, payload);
  return res.data;
};

export const getSession = async (): Promise<ApiResponse<SessionData>> => {
  const res = await axiosInstance.get(API_AUTH_ME);
  return res.data;
};

export const getTrialSummary = async (): Promise<ApiResponse<TrialSummary>> => {
  const res = await axiosInstance.get(API_AUTH_TRIAL);
  return res.data;
};

export const getProviders = async (): Promise<
  ApiResponse<{ google: boolean }>
> => {
  const res = await axiosInstance.get(API_AUTH_PROVIDERS);
  return res.data;
};

export const unlinkGoogle = async (): Promise<ApiResponse<null>> => {
  const res = await axiosInstance.delete(API_AUTH_GOOGLE);
  return res.data;
};

export const logout = async (): Promise<ApiResponse<null>> => {
  const res = await axiosInstance.post(API_AUTH_LOGOUT);
  return res.data;
};
