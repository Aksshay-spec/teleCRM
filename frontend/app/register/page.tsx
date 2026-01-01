"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    try {
      await apiRequest("/auth/signup", {
        method: "POST",
        body: JSON.stringify({
          organizationName: formData.get("organizationName"),
          organizationEmail: formData.get("organizationEmail"),
          organizationPassword: formData.get("organizationPassword"),
          adminEmail: formData.get("adminEmail"),
          adminPassword: formData.get("adminPassword"),
          adminDesignation: formData.get("adminDesignation"),
        }),
      });

      router.push("/login");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-[420px]">
        <CardHeader>
          <CardTitle>Register Organization</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <p className="text-sm text-red-500">{error}</p>}

            <Input name="organizationName" placeholder="Organization Name" required />
            <Input name="organizationEmail" type="email" placeholder="Organization Email" required />
            <Input name="organizationPassword" type="password" placeholder="Org Password" required />

            <Input name="adminEmail" type="email" placeholder="Admin Email" required />
            <Input name="adminPassword" type="password" placeholder="Admin Password" required />
            <Input name="adminDesignation" placeholder="Admin Designation" required />

            <Button className="w-full" disabled={loading}>
              {loading ? "Creating..." : "Register"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
