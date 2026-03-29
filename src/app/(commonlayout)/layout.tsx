import FooterSection from "@/src/components/footer";
import NavbarComponent from "@/src/components/shared/Navbar";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div className="h-16">
        <NavbarComponent />
      </div>
      <main className="min-h-[calc(100vh-366px)]">
         {children}
      </main>
      <FooterSection />
    </>
  );
};

export default CommonLayout;
