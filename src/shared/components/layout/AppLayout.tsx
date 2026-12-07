import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import PageContainer from "./PageContainer";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";

export default function AppLayout() {
  useCurrentUser();
  return (
    <div className="relative min-h-screen bg-[#C5DAF4]">
      <div className="relative">
        <Navbar />
        <PageContainer>
          <Outlet />
        </PageContainer>
      </div>
    </div>
  );
}
