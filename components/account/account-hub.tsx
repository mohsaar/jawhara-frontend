'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ChevronDown,
  ClipboardList,
  Copy,
  Gift,
  Heart,
  MapPin,
  PackageCheck,
  Pencil,
  Plus,
  ShoppingBag,
  Sparkles,
  Truck,
  UserRound,
  X,
} from 'lucide-react';
import { useStore } from '@/context/store-context';
import { useAccountPreview } from '@/hooks/use-account-preview';
import { categories, formatPrice, getProduct, products } from '@/lib/mock-data';
import type { AccountOrder, CompletedOrderScenario, LoyaltyCode } from '@/lib/account-service';

const sections = [
  { id: 'overview', label: 'نظرة عامة', icon: Sparkles },
  { id: 'profile', label: 'الملف والعناوين', icon: UserRound },
  { id: 'orders', label: 'الطلبات', icon: ClipboardList },
  { id: 'wishlist', label: 'المفضلة', icon: Heart },
  { id: 'loyalty', label: 'الولاء والرموز', icon: Gift },
] as const;

type SectionId = (typeof sections)[number]['id'];

const loyaltyCodes: LoyaltyCode[] = [
  {
    code: 'JAWHARA10',
    title: 'ترحيب الجوهرة',
    description: 'خصم ١٠٪ على طلبك الأول',
    minimumOrder: 500,
    expiresAt: '٣١ يناير ٢٠٢٧',
    milestone: 0,
  },
  {
    code: 'JAWHARA15',
    title: 'مكافأة الطلب الثاني',
    description: 'خصم ١٥٪ على طلبك التالي',
    minimumOrder: 750,
    expiresAt: '٣١ يناير ٢٠٢٧',
    milestone: 2,
  },
  {
    code: 'FREESHIP3',
    title: 'هدية الطلب الثالث',
    description: 'شحن مجاني على طلبك التالي',
    minimumOrder: 500,
    expiresAt: '٣١ يناير ٢٠٢٧',
    milestone: 3,
  },
];

const scenarios: { value: CompletedOrderScenario; label: string }[] = [
  { value: 0, label: '٠ طلب' },
  { value: 1, label: 'طلب واحد' },
  { value: 2, label: 'طلبان' },
  { value: 3, label: '٣+' },
];

function OrderCard({ order, onReorder }: { order: AccountOrder; onReorder: (order: AccountOrder) => void }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const StatusIcon = order.status === 'تم التوصيل' ? PackageCheck : Truck;

  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-card">
      <div className="flex items-start justify-between gap-3 border-b border-border bg-secondary/50 px-4 py-4 sm:px-5">
        <div className="min-w-0">
          <p className="font-mono text-sm font-bold text-foreground" dir="ltr">{order.id}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {new Date(`${order.date}T12:00:00`).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs font-bold text-champagne-dark">
          <StatusIcon className="size-3.5" aria-hidden="true" />{order.status}
        </span>
      </div>
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex -space-x-3 space-x-reverse">
            {order.items.slice(0, 3).map((item) => (
              <img key={`${order.id}-${item.productId}`} src={item.image} alt="" className="size-12 rounded-xl border-2 border-card object-cover" />
            ))}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-foreground">{order.items.length} منتجات</p>
            <p className="truncate text-xs text-muted-foreground">{order.items.map((item) => item.title).join('، ')}</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <p className="font-cairo text-sm font-bold text-champagne-dark">{formatPrice(order.total)}</p>
          <button type="button" onClick={() => setDetailsOpen((open) => !open)} aria-expanded={detailsOpen} className="inline-flex min-h-10 items-center gap-1 rounded-full border border-border px-3 text-xs font-bold text-foreground transition-colors hover:bg-secondary">
            التفاصيل <ChevronDown className={`size-4 transition-transform ${detailsOpen ? 'rotate-180' : ''}`} />
          </button>
          <button type="button" onClick={() => onReorder(order)} aria-label={`إعادة طلب ${order.id}`} className="flex size-10 items-center justify-center rounded-full bg-charcoal text-ivory transition-colors hover:bg-charcoal/85">
            <ShoppingBag className="size-4" />
          </button>
        </div>
      </div>
      {detailsOpen && (
        <div className="border-t border-border px-4 py-3 sm:px-5">
          {order.items.map((item) => (
            <div key={`${order.id}-${item.productId}-details`} className="flex items-center justify-between gap-3 py-2 text-xs">
              <span className="min-w-0 truncate text-foreground">{item.title} · {item.color} · {item.size}</span>
              <span className="shrink-0 text-muted-foreground">{item.quantity} × {formatPrice(item.unitPrice)}</span>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

function LoyaltyCard({ code, isNew, onCopy, copied }: { code: LoyaltyCode; isNew: boolean; onCopy: (code: string) => void; copied: boolean }) {
  return (
    <article className="rounded-2xl border border-champagne/30 bg-background p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-cairo text-sm font-bold text-foreground">{code.title}</h3>
            {isNew && <span className="rounded-full bg-champagne/15 px-2 py-0.5 text-[11px] font-bold text-champagne-dark">جديد</span>}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{code.description}</p>
        </div>
        <Gift className="size-5 shrink-0 text-champagne-dark" aria-hidden="true" />
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-xl border border-dashed border-champagne/50 bg-card p-2">
        <code className="min-w-0 flex-1 truncate px-2 font-mono text-xs font-bold tracking-normal text-foreground" dir="ltr">{code.code}</code>
        <button type="button" aria-label="نسخ رمز الخصم" onClick={() => onCopy(code.code)} className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-lg bg-charcoal px-2.5 text-xs font-bold text-ivory transition-colors hover:bg-charcoal/85">
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? 'تم النسخ' : 'نسخ'}
        </button>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
        حد أدنى {formatPrice(code.minimumOrder)} · صالح حتى {code.expiresAt} · لا يجمع مع عروض أخرى
      </p>
    </article>
  );
}

export default function AccountHub() {
  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const [editingProfile, setEditingProfile] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [addressFormOpen, setAddressFormOpen] = useState(false);
  const [addressDraft, setAddressDraft] = useState({ label: '', city: '', street: '' });
  const { addToCart } = useStore();
  const {
    completedOrders,
    snapshot,
    newlyUnlocked,
    selectScenario,
    saveProfile,
    setDefaultAddress,
    removeWishlistItem,
    addAddress,
  } = useAccountPreview();
  const [profileDraft, setProfileDraft] = useState(snapshot.profile);

  const visibleCodes = useMemo(() => loyaltyCodes.filter((code) => (
    (code.milestone === 0 && completedOrders === 0)
    || (code.milestone > 0 && completedOrders >= code.milestone)
  )), [completedOrders]);

  const recommendations = useMemo(() => categories.map((category) => ({
    category,
    product: products.find((product) => product.category_id === category.id),
  })).filter((entry): entry is { category: (typeof categories)[number]; product: (typeof products)[number] } => Boolean(entry.product)), []);

  const notify = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(''), 2600);
  };

  const addProductToCart = (productId: number, variationId?: number, quantity = 1) => {
    const product = getProduct(productId);
    const variation = variationId
      ? product?.variations.find((item) => item.id === variationId)
      : product?.variations.find((item) => item.stock_quantity > 0);
    if (!product || !variation) return;
    addToCart(product.id, variation.id, quantity);
    notify('أضيف المنتج إلى سلتك');
  };

  const reorder = (order: AccountOrder) => {
    order.items.forEach((item) => addProductToCart(item.productId, item.variationId, item.quantity));
    notify('أضفنا منتجات الطلب إلى سلتك');
  };

  const copyCode = async (code: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      notify('تعذر نسخ الرمز تلقائياً');
    }
  };

  const saveProfileDraft = async () => {
    await saveProfile(profileDraft);
    setEditingProfile(false);
    notify('تم تحديث بيانات الملف الشخصي في المعاينة');
  };

  const submitAddress = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!addressDraft.label.trim() || !addressDraft.city.trim() || !addressDraft.street.trim()) return;
    await addAddress({
      label: addressDraft.label.trim(),
      fullName: snapshot.profile.name,
      phone: snapshot.profile.phone,
      city: addressDraft.city.trim(),
      governorate: 'الدقهلية',
      country: 'مصر',
      street: addressDraft.street.trim(),
    });
    setAddressDraft({ label: '', city: '', street: '' });
    setAddressFormOpen(false);
    notify('تمت إضافة العنوان في المعاينة');
  };

  const renderLoyalty = () => (
    <section className="flex flex-col gap-4" aria-labelledby="loyalty-heading">
      <div>
        <h2 id="loyalty-heading" className="font-cairo text-xl font-extrabold text-foreground">مكافآت الجوهرة</h2>
        <p className="mt-1 text-sm text-muted-foreground">كل طلب مكتمل يقرّبك من هدية جديدة.</p>
      </div>
      <div className="rounded-2xl bg-secondary/65 p-4">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="font-bold text-foreground">{completedOrders === 3 ? '٣+' : completedOrders.toLocaleString('ar-EG')} من ٣ طلبات مكتملة</span>
          <span className="text-xs text-muted-foreground">{completedOrders >= 3 ? 'جميع المكافآت مفتوحة' : `باقي ${ (3 - completedOrders).toLocaleString('ar-EG') } طلبات`}</span>
        </div>
        <div className="mt-3 flex gap-2" aria-label={`تقدم الولاء: ${completedOrders} من 3`}>
          {[1, 2, 3].map((step) => <span key={step} className={`h-2 flex-1 rounded-full ${completedOrders >= step ? 'bg-champagne' : 'bg-border'}`} />)}
        </div>
      </div>
      {visibleCodes.length > 0 ? (
        <div className="flex flex-col gap-3">
          {visibleCodes.map((code) => <LoyaltyCard key={code.code} code={code} isNew={newlyUnlocked.includes(code.code)} onCopy={copyCode} copied={copiedCode === code.code} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border p-5 text-center">
          <Gift className="mx-auto size-7 text-champagne-dark" />
          <p className="mt-2 font-bold text-foreground">مكافأتك التالية تقترب</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">أكملي طلباً واحداً لفتح خصم ١٥٪ على طلبك التالي.</p>
          <Link href="/shop" className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-charcoal px-4 text-xs font-bold text-ivory">تصفحي المنتجات <ArrowLeft className="size-3.5" /></Link>
        </div>
      )}
      <p className="text-xs leading-relaxed text-muted-foreground">تُحتسب المكافآت من الطلبات التي تم توصيلها فقط. كل رمز للاستخدام مرة واحدة، خلال مدة صلاحيته، ولا يجمع مع رمز أو عرض آخر.</p>
    </section>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-24 sm:px-6 lg:px-8">
      <header className="mb-5 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne/30 bg-champagne/10 px-3 py-1 text-xs font-bold text-champagne-dark">
            <span className="size-1.5 rounded-full bg-champagne" /> وضع المعاينة · بيانات تجريبية
          </span>
          <h1 className="mt-3 font-cairo text-balance text-xl font-extrabold text-foreground sm:text-3xl">مساحة الجوهرة الخاصة بك</h1>
          <p className="mt-1 text-sm text-muted-foreground">أهلاً، {snapshot.profile.name.split(' ')[0]} — كل تفاصيلك في مكان واحد.</p>
        </div>
        <Link href="/shop" className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-border bg-card px-4 text-sm font-bold text-foreground transition-colors hover:bg-secondary sm:self-auto">
          تابعي التسوق <ArrowLeft className="size-4" />
        </Link>
      </header>

      <section className="mb-5 rounded-3xl bg-charcoal p-4 text-ivory sm:p-6" aria-labelledby="scenario-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="scenario-heading" className="font-cairo text-base font-bold">جرّبي حالات الولاء</h2>
            <p className="mt-1 text-xs leading-relaxed text-ivory/70">غيّري عدد الطلبات المكتملة لمعاينة الرموز التي يفتحها كل مستوى.</p>
          </div>
          <div className="grid grid-cols-4 gap-1 rounded-2xl bg-ivory/10 p-1" role="group" aria-label="عدد الطلبات المكتملة للمعاينة">
            {scenarios.map((scenario) => (
              <button key={scenario.value} type="button" aria-pressed={completedOrders === scenario.value} onClick={() => selectScenario(scenario.value)} className={`min-h-11 rounded-xl px-2 text-xs font-bold transition-colors ${completedOrders === scenario.value ? 'bg-ivory text-charcoal' : 'text-ivory/75 hover:bg-ivory/10 hover:text-ivory'}`}>
                {scenario.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <nav aria-label="أقسام الحساب" className="no-scrollbar -mx-4 mb-5 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button key={section.id} type="button" aria-current={activeSection === section.id ? 'page' : undefined} onClick={() => setActiveSection(section.id)} className={`inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full px-4 text-sm font-bold transition-colors ${activeSection === section.id ? 'bg-charcoal text-ivory' : 'border border-border bg-card text-foreground hover:bg-secondary'}`}>
              <Icon className="size-4" />{section.label}
              {section.id === 'loyalty' && newlyUnlocked.length > 0 && <span className="size-2 rounded-full bg-champagne" aria-label="مكافأة جديدة" />}
            </button>
          );
        })}
      </nav>

      {activeSection === 'overview' && (
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {[
              { label: 'الطلبات', value: snapshot.orders.length.toLocaleString('ar-EG'), icon: ClipboardList },
              { label: 'المفضلة', value: snapshot.wishlistProductIds.length.toLocaleString('ar-EG'), icon: Heart },
              { label: 'العناوين', value: snapshot.addresses.length.toLocaleString('ar-EG'), icon: MapPin },
            ].map((item) => (
              <button key={item.label} type="button" onClick={() => setActiveSection(item.label === 'الطلبات' ? 'orders' : item.label === 'المفضلة' ? 'wishlist' : 'profile')} className="flex min-h-24 flex-col justify-between rounded-2xl border border-border bg-card p-3 text-right transition-colors hover:border-champagne/50 sm:p-4">
                <item.icon className="size-4 text-champagne-dark" />
                <span className="flex items-end justify-between gap-2"><span className="text-xs text-muted-foreground">{item.label}</span><span className="font-cairo text-lg font-bold text-foreground">{item.value}</span></span>
              </button>
            ))}
          </div>
          {renderLoyalty()}
          <section className="flex flex-col gap-4" aria-labelledby="recommendations-heading">
            <div className="flex items-end justify-between gap-3">
              <div><h2 id="recommendations-heading" className="font-cairo text-xl font-extrabold text-foreground">اختيارات قد تعجبك</h2><p className="mt-1 text-sm text-muted-foreground">مختارات جديدة من أقسام الجوهرة.</p></div>
              <Link href="/shop" className="shrink-0 text-xs font-bold text-champagne-dark">كل المنتجات</Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {recommendations.map(({ category, product }) => (
                <article key={category.id} className="overflow-hidden rounded-2xl border border-border bg-card">
                  <Link href={`/products/${product.id}`} className="block">
                    <img src={product.images[0]} alt={product.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                    <div className="p-3"><p className="text-[11px] font-bold text-champagne-dark">{category.name}</p><h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-relaxed text-foreground">{product.title}</h3><p className="mt-1 text-xs text-muted-foreground">{formatPrice(product.price)}</p></div>
                  </Link>
                  <div className="px-3 pb-3"><button type="button" onClick={() => addProductToCart(product.id)} className="flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-secondary text-xs font-bold text-foreground transition-colors hover:bg-secondary/75"><Plus className="size-4" /> أضيفي للسلة</button></div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {activeSection === 'profile' && (
        <div className="flex flex-col gap-5">
          <section className="rounded-3xl border border-border bg-card p-4 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div><h2 className="font-cairo text-xl font-extrabold text-foreground">الملف الشخصي</h2><p className="mt-1 text-sm text-muted-foreground">بيانات التواصل الخاصة بحساب المعاينة.</p></div>
              <button type="button" onClick={() => { setProfileDraft(snapshot.profile); setEditingProfile((editing) => !editing); }} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-bold text-foreground"><Pencil className="size-3.5" />{editingProfile ? 'إلغاء' : 'تعديل'}</button>
            </div>
            {editingProfile ? (
              <form onSubmit={(event) => { event.preventDefault(); void saveProfileDraft(); }} className="mt-5 flex flex-col gap-4">
                <label className="flex flex-col gap-1.5 text-xs font-bold text-foreground">الاسم الكامل<input required value={profileDraft.name} onChange={(event) => setProfileDraft((profile) => ({ ...profile, name: event.target.value }))} className="h-12 rounded-xl border border-border bg-background px-3 text-sm font-normal" /></label>
                <label className="flex flex-col gap-1.5 text-xs font-bold text-foreground">البريد الإلكتروني<input required type="email" dir="ltr" value={profileDraft.email} onChange={(event) => setProfileDraft((profile) => ({ ...profile, email: event.target.value }))} className="h-12 rounded-xl border border-border bg-background px-3 text-left text-sm font-normal" /></label>
                <label className="flex flex-col gap-1.5 text-xs font-bold text-foreground">رقم الهاتف<input required inputMode="tel" dir="ltr" value={profileDraft.phone} onChange={(event) => setProfileDraft((profile) => ({ ...profile, phone: event.target.value }))} className="h-12 rounded-xl border border-border bg-background px-3 text-left text-sm font-normal" /></label>
                <button type="submit" className="min-h-11 rounded-full bg-charcoal px-5 text-sm font-bold text-ivory">حفظ التغييرات</button>
              </form>
            ) : (
              <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                <div><dt className="text-xs text-muted-foreground">الاسم</dt><dd className="mt-1 font-bold text-foreground">{snapshot.profile.name}</dd></div>
                <div><dt className="text-xs text-muted-foreground">البريد الإلكتروني</dt><dd dir="ltr" className="mt-1 break-all text-right text-sm font-medium text-foreground">{snapshot.profile.email}</dd></div>
                <div><dt className="text-xs text-muted-foreground">رقم الهاتف</dt><dd dir="ltr" className="mt-1 text-right font-medium text-foreground">{snapshot.profile.phone}</dd></div>
              </dl>
            )}
          </section>

          <section className="flex flex-col gap-4" aria-labelledby="addresses-heading">
            <div className="flex items-end justify-between gap-3">
              <div><h2 id="addresses-heading" className="font-cairo text-xl font-extrabold text-foreground">عناوين التوصيل</h2><p className="mt-1 text-sm text-muted-foreground">الدقهلية، مصر · المنصورة وطلخا وبلقاس</p></div>
              <button type="button" onClick={() => setAddressFormOpen((open) => !open)} className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-border px-3 text-xs font-bold text-foreground"><Plus className="size-4" />إضافة عنوان</button>
            </div>
            {addressFormOpen && (
              <form onSubmit={(event) => void submitAddress(event)} className="grid gap-3 rounded-2xl border border-champagne/30 bg-card p-4 sm:grid-cols-3">
                <label className="flex flex-col gap-1 text-xs font-bold">اسم العنوان<input required value={addressDraft.label} onChange={(event) => setAddressDraft((draft) => ({ ...draft, label: event.target.value }))} placeholder="مثال: العمل" className="h-11 rounded-xl border border-border bg-background px-3 text-sm font-normal" /></label>
                <label className="flex flex-col gap-1 text-xs font-bold">المدينة<input required value={addressDraft.city} onChange={(event) => setAddressDraft((draft) => ({ ...draft, city: event.target.value }))} placeholder="المنصورة" className="h-11 rounded-xl border border-border bg-background px-3 text-sm font-normal" /></label>
                <label className="flex flex-col gap-1 text-xs font-bold">العنوان بالتفصيل<input required value={addressDraft.street} onChange={(event) => setAddressDraft((draft) => ({ ...draft, street: event.target.value }))} placeholder="الشارع ورقم المبنى" className="h-11 rounded-xl border border-border bg-background px-3 text-sm font-normal" /></label>
                <div className="flex gap-2 sm:col-span-3"><button type="submit" className="min-h-10 rounded-full bg-charcoal px-4 text-xs font-bold text-ivory">حفظ العنوان</button><button type="button" onClick={() => setAddressFormOpen(false)} className="min-h-10 rounded-full border border-border px-4 text-xs font-bold">إلغاء</button></div>
              </form>
            )}
            <div className="grid gap-3 md:grid-cols-2">
              {snapshot.addresses.map((address) => (
                <article key={address.id} className="rounded-2xl border border-border bg-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex gap-3"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary"><MapPin className="size-4 text-champagne-dark" /></span><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-bold text-foreground">{address.label}</h3>{address.isDefault && <span className="rounded-full bg-champagne/15 px-2 py-0.5 text-[10px] font-bold text-champagne-dark">الافتراضي</span>}</div><p className="mt-1 text-sm text-muted-foreground">{address.fullName} · {address.phone}</p></div></div>
                    {!address.isDefault && <button type="button" onClick={() => void setDefaultAddress(address.id)} className="min-h-9 shrink-0 rounded-full border border-border px-3 text-[11px] font-bold text-foreground">تعيين افتراضي</button>}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground">{address.street}</p>
                  <p className="text-xs text-muted-foreground">{address.city}، {address.governorate}، {address.country}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {activeSection === 'orders' && (
        <section className="flex flex-col gap-4" aria-labelledby="orders-heading">
          <div><h2 id="orders-heading" className="font-cairo text-xl font-extrabold text-foreground">سجل الطلبات</h2><p className="mt-1 text-sm text-muted-foreground">{completedOrders.toLocaleString('ar-EG')} طلب مكتمل في حالة المعاينة المحددة.</p></div>
          {snapshot.orders.length ? snapshot.orders.map((order) => <OrderCard key={order.id} order={order} onReorder={reorder} />) : (
            <div className="rounded-3xl border border-dashed border-border bg-card px-5 py-12 text-center"><PackageCheck className="mx-auto size-9 text-muted-foreground" /><h3 className="mt-3 font-cairo text-lg font-bold text-foreground">لا توجد طلبات مكتملة بعد</h3><p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">عند إتمام أول طلب ستظهر تفاصيله هنا، وتبدأ مكافآت الجوهرة بالتدرّج.</p><Link href="/shop" className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-charcoal px-5 text-sm font-bold text-ivory">تصفحي التشكيلة <ArrowLeft className="size-4" /></Link></div>
          )}
        </section>
      )}

      {activeSection === 'wishlist' && (
        <section className="flex flex-col gap-4" aria-labelledby="wishlist-heading">
          <div><h2 id="wishlist-heading" className="font-cairo text-xl font-extrabold text-foreground">قائمة المفضلة</h2><p className="mt-1 text-sm text-muted-foreground">قطع حفظتيها لتعودي إليها في أي وقت.</p></div>
          {snapshot.wishlistProductIds.length ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {snapshot.wishlistProductIds.map((productId) => {
                const product = getProduct(productId);
                if (!product) return null;
                return (
                  <article key={product.id} className="overflow-hidden rounded-2xl border border-border bg-card">
                    <Link href={`/products/${product.id}`}><img src={product.images[0]} alt={product.title} className="aspect-[4/3] w-full object-cover" loading="lazy" /><div className="p-3"><p className="text-[11px] font-bold text-champagne-dark">{categories.find((category) => category.id === product.category_id)?.name}</p><h3 className="mt-1 min-h-10 text-sm font-bold leading-relaxed text-foreground">{product.title}</h3><p className="mt-1 text-xs text-muted-foreground">{formatPrice(product.price)}</p></div></Link>
                    <div className="flex gap-2 px-3 pb-3"><button type="button" onClick={() => addProductToCart(product.id)} className="min-h-10 flex-1 rounded-xl bg-charcoal px-2 text-[11px] font-bold text-ivory">أضيفي للسلة</button><button type="button" onClick={() => void removeWishlistItem(product.id)} aria-label={`إزالة ${product.title} من المفضلة`} className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border text-muted-foreground hover:text-foreground"><X className="size-4" /></button></div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-border bg-card px-5 py-12 text-center"><Heart className="mx-auto size-9 text-muted-foreground" /><h3 className="mt-3 font-cairo text-lg font-bold text-foreground">قائمة المفضلة فارغة</h3><Link href="/shop" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-charcoal px-5 text-sm font-bold text-ivory">استكشفي المنتجات</Link></div>
          )}
        </section>
      )}

      {activeSection === 'loyalty' && renderLoyalty()}

      {toastMessage && <div role="status" className="fixed bottom-24 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-charcoal px-4 py-3 text-xs font-bold text-ivory shadow-warm"><BadgeCheck className="size-4 text-champagne" />{toastMessage}</div>}
    </div>
  );
}
