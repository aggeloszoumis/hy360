import toast from "react-hot-toast";

/** standard result type for all server actions */
export interface ActionResult {
  success: boolean;
  message: string;
}

/**
 * displays toast notification based on action result.
 * optionally runs callback on success (e.g., closing a dialog).
 */
export function handleActionResult(
  result: ActionResult,
  onSuccess?: () => void
) {
  if (result.success) {
    toast.success(result.message);
    onSuccess?.();
  } else {
    toast.error(result.message);
  }
}
