"use client";

import { authClient } from "@/lib/auth-client";
import { Logout } from "@/components/logout";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function DashboardClient() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <p>Loading...</p>;
  if (!session?.user) return <p>Not logged in</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-gray-900 to-slate-800 p-6">
      <Card className="w-full max-w-md bg-white/6 backdrop-blur border border-white/10 shadow-xl">
        <CardHeader className="flex flex-col items-center gap-2 px-8 pt-6">
          <div className="w-20 h-20 rounded-full bg-linear-to-br from-gray-400 to-gray-300 flex items-center justify-center text-xl font-semibold text-slate-900">
            {session.user.name?.slice(0, 1) ?? session.user.email?.slice(0, 1)}
          </div>
          <CardTitle className="text-lg text-white/90">
            {session.user.name ?? session.user.email}
          </CardTitle>
          <CardDescription className="text-sm text-white/70">
            You are logged in as {session.user.email}
          </CardDescription>
        </CardHeader>

        <CardFooter className="px-8 pb-6 flex justify-center">
          <Logout />
        </CardFooter>
      </Card>
    </div>
  );
}
