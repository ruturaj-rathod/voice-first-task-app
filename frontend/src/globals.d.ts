// globals.d.ts
export {}

declare global {
  interface ApiError {
    status: boolean
    message: string
    code?: string
    errors?: { [key: string]: string | string[] }
  }
}
