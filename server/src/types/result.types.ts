export type ResultTypes<T = unknown> =
  | { success: true; status: number; data: T }
  | { success: false; status: number; error: string };
