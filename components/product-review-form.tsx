'use client';

import { FormEvent, useRef, useState } from 'react';
import { Star } from 'lucide-react';

export type ReviewSubmission = {
  reviewerName: string;
  rating: number;
  comment: string;
};

type ProductReviewFormProps = {
  onSubmit: (review: ReviewSubmission) => void;
};

const COOLDOWN_MS = 30_000;

function normalizeReviewText(value: string) {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

export default function ProductReviewForm({ onSubmit }: ProductReviewFormProps) {
  const lastSubmittedAt = useRef<number | null>(null);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = normalizeReviewText(name);
    const cleanComment = normalizeReviewText(comment);

    if (cleanName.length < 2 || cleanName.length > 60) {
      setError('يرجى إدخال اسم من حرفين إلى ٦٠ حرفاً.');
      setSubmitted(false);
      return;
    }
    if (cleanComment.length < 5 || cleanComment.length > 500) {
      setError('يرجى كتابة تعليق من ٥ إلى ٥٠٠ حرف.');
      setSubmitted(false);
      return;
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      setError('اختاري تقييماً من نجمة إلى خمس نجوم.');
      setSubmitted(false);
      return;
    }

    const now = Date.now();
    if (lastSubmittedAt.current !== null && now - lastSubmittedAt.current < COOLDOWN_MS) {
      setError('يرجى الانتظار قليلاً قبل إرسال تقييم آخر.');
      setSubmitted(false);
      return;
    }

    const review: ReviewSubmission = {
      reviewerName: cleanName,
      rating,
      comment: cleanComment,
    };
    lastSubmittedAt.current = now;
    onSubmit(review);
    setName('');
    setComment('');
    setRating(5);
    setError('');
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h3 className="font-cairo text-lg font-bold text-charcoal">أضيفي تقييمك</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        شاركينا رأيك في هذا المنتج. التقييم محفوظ محلياً في هذه الصفحة حالياً.
      </p>

      <div className="mt-5 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="reviewer-name" className="text-sm font-bold text-charcoal">الاسم</label>
          <input
            id="reviewer-name"
            name="reviewerName"
            value={name}
            onChange={(event) => setName(event.target.value.slice(0, 120))}
            maxLength={120}
            autoComplete="name"
            required
            className="min-h-11 rounded-xl border border-border bg-background px-4 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-champagne"
            aria-describedby="reviewer-name-hint"
          />
          <span id="reviewer-name-hint" className="text-xs text-muted-foreground">٢–٦٠ حرفاً بعد تنسيق المسافات</span>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-bold text-charcoal">التقييم</legend>
          <div role="radiogroup" aria-label="التقييم من نجمة إلى خمس نجوم" className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, index) => {
              const value = index + 1;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={rating === value}
                  aria-label={`${value} ${value === 1 ? 'نجمة' : 'نجوم'}`}
                  onClick={() => setRating(value)}
                  className="rounded-md p-1.5 outline-none transition hover:scale-105 focus-visible:ring-2 focus-visible:ring-champagne"
                >
                  <Star className={`size-6 ${value <= rating ? 'fill-champagne text-champagne' : 'text-border'}`} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex flex-col gap-2">
          <label htmlFor="review-comment" className="text-sm font-bold text-charcoal">تعليقك</label>
          <textarea
            id="review-comment"
            name="comment"
            value={comment}
            onChange={(event) => setComment(event.target.value.slice(0, 1000))}
            maxLength={1000}
            rows={4}
            required
            className="resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm leading-relaxed text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-champagne"
            aria-describedby="review-comment-hint"
          />
          <span id="review-comment-hint" className="text-xs text-muted-foreground">٥–٥٠٠ حرفاً بعد تنسيق المسافات</span>
        </div>

        {error && <p role="alert" className="text-sm font-semibold text-destructive">{error}</p>}
        {submitted && <p role="status" className="text-sm font-semibold text-green-700">تمت إضافة تقييمك لهذه الصفحة.</p>}

        <button type="submit" className="min-h-11 w-full rounded-full bg-charcoal px-6 py-3 text-sm font-bold text-ivory transition hover:bg-charcoal/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 sm:w-fit">
          إرسال التقييم
        </button>
      </div>
    </form>
  );
}
