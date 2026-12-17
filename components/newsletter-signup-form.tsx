'use client';

export default function NewsletterSignupForm() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        required
        placeholder="بريدك الإلكتروني"
        className="h-12 flex-1 rounded-full border border-border bg-ivory px-5 text-sm outline-none transition-colors focus:border-champagne"
      />
      <button
        type="submit"
        className="h-12 rounded-full bg-charcoal px-8 text-sm font-bold text-ivory transition-transform hover:scale-[1.03] active:scale-[0.98]"
      >
        اشتراك
      </button>
    </form>
  );
}
