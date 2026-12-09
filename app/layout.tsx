import { ProjectConvexProvider } from "./convex-provider";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="mx-auto max-w-3xl px-6 py-12 leading-relaxed">
        <ProjectConvexProvider>{children}</ProjectConvexProvider>
      </body>
    </html>
  );
}
