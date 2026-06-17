import { PublicHeader } from "@/features/public/public-header";
import { PublicFooter } from "@/features/public/public-footer";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PublicHeader />
    
      {children} 
      <PublicFooter />
    </>
  );
}