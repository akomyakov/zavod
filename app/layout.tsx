import { ProjectConvexProvider } from "./convex-provider";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <ProjectConvexProvider>{children}</ProjectConvexProvider>
      </body>
    </html>
  );
}
