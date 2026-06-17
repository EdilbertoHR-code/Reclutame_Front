import { PublicHeader } from "@/features/public/public-header";
import { PublicFooter } from "@/features/public/public-footer";


export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicHeader />
      <main>{children}</main>
      <PublicFooter />
    </div>
  );
}
