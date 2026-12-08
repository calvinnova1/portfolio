export const metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="admin">{children}</div>;
}
