'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, UserRoundPlus } from 'lucide-react';
import { FadeInUp } from '@/components/motion-primitives';

const registerSchema = z
  .object({
    name: z.string().min(3, 'الاسم مطلوب (٣ أحرف على الأقل)'),
    email: z.string().email('بريد إلكتروني غير صالح'),
    phone: z
      .string()
      .regex(/^01[0-9]{9}$/, 'رقم هاتف مصري صحيح مطلوب (١١ رقم يبدأ بـ 01)'),
    password: z.string().min(6, 'كلمة المرور ٦ أحرف على الأقل'),
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    message: 'كلمتا المرور غير متطابقتين',
    path: ['confirm'],
  });

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (_data: RegisterForm) => {
    // TODO(Laravel): POST /api/register via Sanctum — replaced by real auth.
    await new Promise((r) => setTimeout(r, 700));
    router.push('/');
  };

  const fields = [
    { name: 'name' as const, label: 'الاسم بالكامل', type: 'text', placeholder: 'مثال: سارة أحمد', ltr: false },
    { name: 'email' as const, label: 'البريد الإلكتروني', type: 'email', placeholder: 'name@example.com', ltr: true },
    { name: 'phone' as const, label: 'رقم الهاتف', type: 'tel', placeholder: '01xxxxxxxxx', ltr: true },
  ];

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 pb-24 pt-32">
      <FadeInUp>
        <div className="rounded-[2rem] border border-border bg-card p-8 shadow-warm sm:p-10">
          <div className="mb-8 text-center">
            <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-champagne/60 bg-champagne/10 font-cairo text-xl font-bold text-champagne-dark">
              ج
            </span>
            <h1 className="font-cairo text-2xl font-extrabold text-charcoal">
              انضمي إلى الجوهرة
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              أنشئي حسابك لتتابعي طلباتك وتستمك بالعروض الحصرية
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {fields.map((f) => (
              <div key={f.name}>
                <label className="mb-1.5 block text-xs font-bold text-charcoal">
                  {f.label}
                </label>
                <input
                  {...register(f.name)}
                  type={f.type}
                  dir={f.ltr ? 'ltr' : 'rtl'}
                  placeholder={f.placeholder}
                  className={`h-12 w-full rounded-xl border border-border bg-ivory px-4 text-sm outline-none transition-colors focus:border-champagne ${
                    f.ltr ? 'text-right' : ''
                  }`}
                />
                {errors[f.name] && (
                  <p className="mt-1.5 text-xs font-bold text-destructive">
                    {errors[f.name]?.message}
                  </p>
                )}
              </div>
            ))}

            <div>
              <label className="mb-1.5 block text-xs font-bold text-charcoal">
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  dir="ltr"
                  placeholder="••••••••"
                  className="h-12 w-full rounded-xl border border-border bg-ivory px-4 pl-11 text-right text-sm outline-none transition-colors focus:border-champagne"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="إظهار كلمة المرور"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-charcoal"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs font-bold text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-charcoal">
                تأكيد كلمة المرور
              </label>
              <input
                {...register('confirm')}
                type={showPassword ? 'text' : 'password'}
                dir="ltr"
                placeholder="••••••••"
                className="h-12 w-full rounded-xl border border-border bg-ivory px-4 text-right text-sm outline-none transition-colors focus:border-champagne"
              />
              {errors.confirm && (
                <p className="mt-1.5 text-xs font-bold text-destructive">
                  {errors.confirm.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-charcoal text-sm font-bold text-ivory shadow-warm transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
            >
              <UserRoundPlus className="h-4 w-4" />
              {isSubmitting ? 'جارٍ إنشاء الحساب...' : 'إنشاء الحساب'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            لديك حساب بالفعل؟{' '}
            <Link
              href="/login"
              className="font-bold text-champagne-dark hover:underline"
            >
              سجلي الدخول
            </Link>
          </p>
        </div>
      </FadeInUp>
    </div>
  );
}
