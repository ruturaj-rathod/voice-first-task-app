import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { AxiosClient } from "../axios-client";
import type { ProcessMessageBody, ProcessMessageResponse } from "./types";

export function useProcessMessageMutation() {
  return useMutation<ProcessMessageResponse, AxiosError<ApiError> | Error, ProcessMessageBody>({
    mutationFn: async (body: ProcessMessageBody) => {
      const { data } = await AxiosClient.post("/ai/process", body);
      return data;
    },
  });
}
