export function asset(path: string) {
  return (process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? '') + path
}
