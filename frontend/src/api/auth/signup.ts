import type { AxiosError } from "axios"
import { useMutation } from "@tanstack/react-query"

import { AxiosClient } from "../axios-client"

export type SignupBody = {
  name: string
  email: string
  password: string
}

export interface SignupRes {
  user: { id: string; name: string; email: string }
  token: string
}

export function useSignupMutation() {
  const mutation = useMutation<
    SignupRes,
    AxiosError<ApiError> | Error,
    SignupBody
  >({
    mutationFn: async (body: SignupBody): Promise<SignupRes> => {
      return AxiosClient.post("/auth/signup", body).then(
        (response) => response.data
      )
    },
  })

  return mutation
}
