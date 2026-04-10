import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import type { Identity } from "@icp-sdk/core/agent";

export type AuthUser = {
  principal: string;
  shortPrincipal: string;
  identity: Identity;
};

function formatShortPrincipal(principalText: string): string {
  if (principalText.length <= 10) return principalText;
  return `${principalText.slice(0, 10)}...`;
}

export function useAuth() {
  const { identity, login, clear, loginStatus, isInitializing, isLoggingIn } =
    useInternetIdentity();

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  const user: AuthUser | null =
    isAuthenticated && identity
      ? {
          identity,
          principal: identity.getPrincipal().toText(),
          shortPrincipal: formatShortPrincipal(
            identity.getPrincipal().toText(),
          ),
        }
      : null;

  return {
    user,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    loginStatus,
    login,
    logout: clear,
  };
}
