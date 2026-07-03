// Konfigurasi akun GitHub (sumber avatar & favicon)
export const GITHUB_CONFIG = {
  userId: "166832786",
  username: "send0moka", // opsional, untuk referensi
} as const

// URL avatar GitHub dengan ukuran opsional
export const getGitHubAvatarUrl = (size?: number) => {
  const baseUrl = `https://avatars.githubusercontent.com/u/${GITHUB_CONFIG.userId}`
  return size ? `${baseUrl}?v=4&s=${size}` : `${baseUrl}?v=4`
}
