/**
 * Decodes a JWT token from Google Sign-In.
 * Note: This is a simplified client-side decoder and does not perform
 * signature validation. It should only be used for extracting display
 * information from a trusted source like Google's identity service.
 * @param token The JWT credential string.
 * @returns The decoded payload object.
 */
export function decodeJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Failed to decode JWT", e);
    return null;
  }
}
