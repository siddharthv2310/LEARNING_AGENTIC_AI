import { useEffect, type ReactNode } from "react";
import { useAuthStore } from "../../store/authStore";

interface Props {
  children: ReactNode;
}

export default function AuthInitializer({ children }: Props) {
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const isCheckingAuth = useAuthStore(
    (state) => state.isCheckingAuth
  );

  useEffect(() => {
    void checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101116] text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
          <p className="text-sm text-gray-400">
            Restoring your session...
          </p>
        </div>
      </div>
    );
  }

  return children;
}