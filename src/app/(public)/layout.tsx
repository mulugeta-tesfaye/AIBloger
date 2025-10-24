import MainHeader from "@/components/main-header";
import MainFooter from "@/components/main-footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <MainHeader />
      <main className="flex-grow">{children}</main>
      <MainFooter />
    </div>
  );
}
