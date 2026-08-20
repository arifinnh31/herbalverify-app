import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { getUser } from '@/actions/auth';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();
  const userEmail = user?.email || 'admin@herbalverify.com';

  return (
    <div className="flex h-screen bg-muted/30">
      <AdminSidebar userEmail={userEmail} />
      <div className="flex-1 flex flex-col md:pl-64 transition-all min-w-0">
        <AdminHeader userEmail={userEmail} />
        <main className="flex-1 p-4 md:p-8 overflow-auto min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
