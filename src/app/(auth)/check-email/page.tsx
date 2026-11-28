import { CheckEmail } from "@/features/auth/components/check-email";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;
  return <CheckEmail email={email} />;
}
