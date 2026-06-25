"use client";

import {
  Toast,
  ToastBody,
  ToastTitle,
  useToastController,
} from "@fluentui/react-components";

export const APP_TOASTER_ID = "jfluents-app";

export function useAppToast() {
  const { dispatchToast } = useToastController(APP_TOASTER_ID);

  return {
    showError(title: string, body: string) {
      dispatchToast(
        <Toast>
          <ToastTitle>{title}</ToastTitle>
          <ToastBody>{body}</ToastBody>
        </Toast>,
        { intent: "error", timeout: 8000 },
      );
    },
  };
}
