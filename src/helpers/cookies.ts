const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function setCookie(name: string, value: string, days = 7) {
  const expires = new Date(Date.now() + days * MS_PER_DAY).toUTCString();
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

export function getCookie(name: string): string | undefined {
  console.log("Tring to get cookie:", name)
  const match = document.cookie.match(new RegExp(`(?:^|; )${encodeURIComponent(name)}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

export function deleteCookie(name: string) {
  document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}
