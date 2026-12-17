import type { Metadata } from 'next';
import AccountHub from '@/components/account/account-hub';

export const metadata: Metadata = {
  title: 'حسابي | الجوهرة | Jawhara',
  description: 'ملفك الشخصي، عناوين التوصيل، طلباتك، مفضلتك ومكافآت الجوهرة.',
};

export default function AccountPage() {
  return <AccountHub />;
}
