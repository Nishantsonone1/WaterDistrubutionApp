'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth-provider';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User, MapPin, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ThemeToggle } from '@/components/theme-toggle';

export default function ProfilePage() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    await logout();
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
    router.replace('/login');
  };

  if (loading || !user) {
    return (
      <div className="flex h-full items-center justify-center">
        {/* You can add a skeleton loader here */}
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="My Profile"
        description="Manage your personal information"
      >
        <ThemeToggle />
      </PageHeader>
      <div className="flex-1 space-y-6 overflow-y-auto px-4 pb-4">
        <Card>
          <CardHeader className="flex-row items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-xl">{user.name}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
              <span>{user.address}</span>
            </div>
          </CardContent>
        </Card>

        <Button variant="outline" className="w-full">
          Edit Delivery Address
        </Button>
      </div>
      <div className="p-4 mt-auto border-t">
         <Button variant="destructive" className="w-full" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Logout</span>
        </Button>
      </div>
    </div>
  );
}
