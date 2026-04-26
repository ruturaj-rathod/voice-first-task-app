import type { AxiosError } from "axios"
import { useMutation } from "@tanstack/react-query"

import { AxiosClient } from "../axios-client"

export type LoginBody = {
  email: string
  password: string
}

export interface LoginRes {
  user: { id: string; name: string; email: string }
  token: string
}

export function useLoginMutation() {
  const mutation = useMutation<
    LoginRes,
    AxiosError<ApiError> | Error,
    LoginBody
  >({
    mutationFn: async (body: LoginBody): Promise<LoginRes> => {
      return AxiosClient.post("/auth/login", body).then(
        (response) => response.data
      )
    },
  })

  return mutation
}
