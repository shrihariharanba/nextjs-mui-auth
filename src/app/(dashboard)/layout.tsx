import AppSideBar from "../@appSideBar/page"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  
      return (
        <AppSideBar>
          {children}
        </AppSideBar>
      );
    }