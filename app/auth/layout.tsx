export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mt-4 container w-1/4 mx-auto pt-40">{children}</main>
  );
}
