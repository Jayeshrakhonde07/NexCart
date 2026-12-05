import { useCallback } from "react";
import { useAuth, useClerk } from "@clerk/react";

// Runs `action` only if the user is signed in, otherwise opens the sign-in modal.
const useRequireAuth = () => {
  const { isSignedIn, isLoaded } = useAuth();
  const clerk = useClerk();

  return useCallback(
    (action) => {
      if (!isLoaded) return false;

      if (!isSignedIn) {
        clerk.openSignIn();
        return false;
      }

      if (typeof action === "function") action();
      return true;
    },
    [isLoaded, isSignedIn, clerk],
  );
};

export default useRequireAuth;
