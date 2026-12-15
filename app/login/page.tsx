'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { FadeInUp } from '@/components/motion-primitives';

const loginSchema = z.object({
  email: z.string().email('بريد إلكتروني غير صالح'),
  password: z.string().min(6, 'كلمة المرور ٦ أحرف على الأقل'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (_data: LoginForm) => {
    // TODO(Laravel): POST /api/login via Sanctum — replaced by real auth.
    await new Promise((r) => setTimeout(r, 700));
    setServerError(false);
    router.push('/orders');
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 pb-24 pt-32">
      <FadeInUp>
        <div className="rounded-[2rem] border border-border bg-card p-8 shadow-warm sm:p-10">
          <div className="mb-8 text-center">
            <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-champagne/60 bg-champagne/10 font-cairo text-xl font-bold text-champagne-dark">
              ج
            </span>
            <h1 className="font-cairo text-2xl font-extrabold text-charcoal">
              أهلاً بعودتك
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              سجلي الدخول لمتابعة طلباتك ومفضلتك
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-charcoal">
                البريد الإلكتروني
              </label>
              <input
                {...register('email')}
                type="email"
                dir="ltr"
                placeholder="name@example.com"
                className="h-12 w-full rounded-xl border border-border bg-ivory px-4 text-right text-sm outline-none transition-colors focus:border-champagne"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs font-bold text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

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

            {serverError && (
              <p className="rounded-xl bg-destructive/10 px-4 py-3 text-xs font-bold text-destructive">
                بيانات الدخول غير صحيحة، حاولي مرة أخرى
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-charcoal text-sm font-bold text-ivory shadow-warm transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              {isSubmitting ? 'جارٍ الدخول...' : 'تسجيل الدخول'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            ليس لديك حساب؟{' '}
            <Link
              href="/register"
              className="font-bold text-champagne-dark hover:underline"
            >
              أنشئي حساباً جديداً
            </Link>
          </p>
        </div>
      </FadeInUp>
    </div>
  );
}
