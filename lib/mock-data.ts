// Structured to map 1:1 to a relational Laravel backend:
// products / product_variations / categories / reviews / orders tables.

export type Category = {
  id: string;
  name: string;
  tagline: string;
  image: string;
};

export type ProductVariation = {
  id: number;
  size: string;
  color_name: string;
  color_hex: string;
  stock_quantity: number;
};

export type Product = {
  id: number;
  title: string;
  description: string;
  category_id: string;
  images: string[];
  price: number;
  old_price?: number;
  is_new?: boolean;
  rating: number;
  reviews_count: number;
  specs: {
    fabric: string;
    care: string;
    shipping: string;
    origin: string;
  };
  variations: ProductVariation[];
};

export type Review = {
  id: number;
  product_id: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
};

export type CustomerReview = {
  id: number;
  productId: number | null;
  productTitle: string;
  reviewerName: string;
  rating: number;
  comment: string;
  createdAt: string | null;
  isApproved: boolean;
  categorySlug: string | null;
};

export type CartItem = {
  id: string; // `${product_id}-${variation_id}`
  product_id: number;
  variation_id: number;
  quantity: number;
};

export type OrderItem = {
  product_id: number;
  title: string;
  image: string;
  size: string;
  color_name: string;
  quantity: number;
  unit_price: number;
};

export type ShippingInfo = {
  full_name: string;
  phone: string;
  governorate: string;
  address: string;
};

export type Order = {
  id: string;
  created_at: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping_cost: number;
  total: number;
  shipping_method: 'standard' | 'express';
  payment_method: 'cod' | 'card';
  shipping: ShippingInfo;
  status: 'قيد المعالجة' | 'قيد التجهيز' | 'تم الشحن' | 'تم التوصيل';
};

export const SHIPPING_OPTIONS = {
  standard: { label: 'توصيل قياسي', cost: 50, eta: '٣ - ٥ أيام عمل' },
  express: { label: 'توصيل سريع', cost: 100, eta: 'خلال ٢٤ ساعة' },
} as const;

export const GOVERNORATES = [
  'القاهرة',
  'الجيزة',
  'الإسكندرية',
  'الدقهلية',
  'الشرقية',
  'المنوفية',
  'القليوبية',
  'الغربية',
  'بورسعيد',
  'السويس',
  'أسيوط',
  'أسوان',
  'الأقصر',
  'البحر الأحمر',
];

export const PROMO_CODES: Record<string, number> = {
  JAWHARA10: 10,
};

export function formatPrice(amount: number): string {
  return `${new Intl.NumberFormat('ar-EG').format(amount)} ج.م`;
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('ar-EG').format(n);
}

export function getExperienceYears(startYear = 2018): number {
  return Math.max(1, new Date().getFullYear() - startYear);
}

export function discountPercent(price: number, oldPrice?: number): number | null {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export const categories: Category[] = [
  {
    id: 'accessories',
    name: 'إكسسوارات ومجوهرات',
    tagline: 'أساور، خواتم، حلقان وإكسسوارات شعر',
    image:
      'https://images.pexels.com/photos/4155254/pexels-photo-4155254.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'scarves',
    name: 'أزياء وطرح',
    tagline: 'أقمشة حريرية وقطع أنيقة لكل يوم',
    image:
      'https://images.pexels.com/photos/33595151/pexels-photo-33595151.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'care',
    name: 'عناية وعطور',
    tagline: 'عطور ومخمريات ومنتجات عناية مختارة',
    image:
      'https://images.pexels.com/photos/20591019/pexels-photo-20591019.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'children',
    name: 'منتجات أطفال',
    tagline: 'قطع مريحة وناعمة للصغار',
    image:
      'https://images.pexels.com/photos/6632921/pexels-photo-6632921.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const img = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

export const products: Product[] = [
  {
    id: 1,
    title: 'طقم أساور ذهبية متدلية',
    description:
      'أساور ذهبية بلمسة متدلية راقية تمنح معصمك حضوراً ناعماً، تصلح للإطلالات اليومية والمناسبات على حد سواء.',
    category_id: 'accessories',
    images: [img('16918130'), img('10828766')],
    price: 850,
    old_price: 1050,
    rating: 4.9,
    reviews_count: 34,
    specs: {
      fabric: 'مطلي بالذهب عيار ١٨ على نحاس نقي',
      care: 'تُحفظ بعيداً عن العطر والماء، تُنظف بقطعة قماش ناعمة',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل لجميع المحافظات',
      origin: 'تصميم حصري من الجوهرة',
    },
    variations: [
      { id: 101, size: 'مقاس واحد', color_name: 'ذهبي', color_hex: '#9A6B42', stock_quantity: 10 },
      { id: 102, size: 'مقاس واحد', color_name: 'فضي', color_hex: '#C0C0C8', stock_quantity: 6 },
      { id: 103, size: 'مقاس واحد', color_name: 'روز', color_hex: '#D8A48F', stock_quantity: 4 },
    ],
  },
  {
    id: 2,
    title: 'خاتم أنيق بحجر زركون',
    description:
      'خاتم بتصميم بسيط وحجر زركون لامع يضيف لمسة براء وأنوثة لإطلالتك، متوفر بمقاسات متعددة.',
    category_id: 'accessories',
    images: [img('18092913'), img('25227840')],
    price: 620,
    is_new: true,
    rating: 4.8,
    reviews_count: 21,
    specs: {
      fabric: 'فضة إسترليني ٩٢٥ مع حجر زركون',
      care: 'يُحفظ في علبة ناعمة بعيداً عن الرطوبة',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل',
      origin: 'تصميم حصري من الجوهرة',
    },
    variations: [
      { id: 201, size: '٥٤', color_name: 'فضي', color_hex: '#C0C0C8', stock_quantity: 5 },
      { id: 202, size: '٥٦', color_name: 'فضي', color_hex: '#C0C0C8', stock_quantity: 8 },
      { id: 203, size: '٥٨', color_name: 'ذهبي', color_hex: '#9A6B42', stock_quantity: 3 },
    ],
  },
  {
    id: 3,
    title: 'حلقان ذهبية متدلية',
    description:
      'حلقان بتصميم متدلٍّ ناعم يعكس الضوء بأناقة، اللمسة الأخيرة المثالية لإطلالتك.',
    category_id: 'accessories',
    images: [img('7419523'), img('4155254')],
    price: 740,
    rating: 4.7,
    reviews_count: 15,
    specs: {
      fabric: 'مطلي بالذهب، مقاوم للتأكسد',
      care: 'تُنظف بقطعة قماش جافة بعد الاستخدام',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل',
      origin: 'تصميم حصري من الجوهرة',
    },
    variations: [
      { id: 301, size: 'مقاس واحد', color_name: 'ذهبي', color_hex: '#9A6B42', stock_quantity: 7 },
      { id: 302, size: 'مقاس واحد', color_name: 'عاجي', color_hex: '#F0EAD8', stock_quantity: 0 },
    ],
  },
  {
    id: 4,
    title: 'طقم إكسسوارات شعر',
    description:
      'طقم من إكسسوارات الشعر بألوان هادئة وتصاميم راقية، لإطلالة مرتبة بلمسة أنثوية مميزة.',
    category_id: 'accessories',
    images: [img('34786962'), img('38827891')],
    price: 430,
    old_price: 520,
    rating: 4.6,
    reviews_count: 18,
    specs: {
      fabric: 'خليط معادن خفيفة وأقمشة مخملية',
      care: 'تُحفظ بعيداً عن الحرارة المرتفعة',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل',
      origin: 'تجميعة حصرية من الجوهرة',
    },
    variations: [
      { id: 401, size: 'مقاس واحد', color_name: 'بيج', color_hex: '#D6C5B3', stock_quantity: 12 },
      { id: 402, size: 'مقاس واحد', color_name: 'أسود', color_hex: '#1C1917', stock_quantity: 9 },
    ],
  },
  {
    id: 5,
    title: 'طرحة حرير سادة',
    description:
      'طرحة من الحرير الطبيعي الفاخر بملمس انسيابي ينسدل بنعومة، قطعة أساسية في خزانة كل أنيقة.',
    category_id: 'scarves',
    images: [img('27408060'), img('3582113')],
    price: 560,
    rating: 4.9,
    reviews_count: 27,
    specs: {
      fabric: 'حرير طبيعي ١٠٠٪',
      care: 'غسيل يدوي بماء بارد أو تنظيف جاف',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل',
      origin: 'قصّة حصرية من الجوهرة',
    },
    variations: [
      { id: 501, size: 'مقاس واحد', color_name: 'أسود', color_hex: '#1C1917', stock_quantity: 14 },
      { id: 502, size: 'مقاس واحد', color_name: 'بيج', color_hex: '#D6C5B3', stock_quantity: 10 },
      { id: 503, size: 'مقاس واحد', color_name: 'وردي فاتح', color_hex: '#E8C4C4', stock_quantity: 6 },
    ],
  },
  {
    id: 6,
    title: 'شال مطرز فاخر',
    description:
      'شال بتفاصيل مطرزة يدوياً وحواف مصقولة، يمنح إطلالتك دفئاً وفخامة في الأمسيات الباردة.',
    category_id: 'scarves',
    images: [img('33595151'), img('8995783')],
    price: 890,
    is_new: true,
    rating: 4.8,
    reviews_count: 13,
    specs: {
      fabric: 'صوف ناعم مخلوط بتطريز يدوي',
      care: 'تنظيف جاف فقط',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل',
      origin: 'تصميم حصري من الجوهرة',
    },
    variations: [
      { id: 601, size: 'مقاس واحد', color_name: 'كريمي', color_hex: '#F3EDE2', stock_quantity: 5 },
      { id: 602, size: 'مقاس واحد', color_name: 'أخضر زيتوني', color_hex: '#5A5F3C', stock_quantity: 4 },
    ],
  },
  {
    id: 7,
    title: 'طرحة مطبوعة عصرية',
    description:
      'طرحة بطبعة عصرية وألوان متدفقة تنسجم مع إطلالاتك اليومية، خفيفة التنفس وسهلة التنسيق.',
    category_id: 'scarves',
    images: [img('23092140'), img('10634555')],
    price: 480,
    old_price: 600,
    rating: 4.7,
    reviews_count: 22,
    specs: {
      fabric: 'قطن حريري خفيف',
      care: 'غسيل يدوي بماء بارد، كي على حرارة منخفضة',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل',
      origin: 'تصميم حصري من الجوهرة',
    },
    variations: [
      { id: 701, size: 'مقاس واحد', color_name: 'أزرق سماوي', color_hex: '#9CB4D0', stock_quantity: 8 },
      { id: 702, size: 'مقاس واحد', color_name: 'وردي', color_hex: '#E8C4C4', stock_quantity: 7 },
      { id: 703, size: 'مقاس واحد', color_name: 'نبيتي', color_hex: '#7A3B45', stock_quantity: 0 },
    ],
  },
  {
    id: 8,
    title: 'عطر شرقي فاخر',
    description:
      'عطر بتركيبة شرقية دافئة من العود والفانيليا والمسك، ثبات ممتاز يرافقك من الصباح حتى المساء.',
    category_id: 'care',
    images: [img('20591019'), img('20591026')],
    price: 1250,
    rating: 4.9,
    reviews_count: 41,
    specs: {
      fabric: 'مياه عطرية بتركيز ٢٠٪ — عبق شرقي دافئ',
      care: 'يُرشح من مسافة ١٥ سم، يُحفظ بعيداً عن الشمس',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل',
      origin: 'تركيبة حصرية من الجوهرة',
    },
    variations: [
      { id: 801, size: '١٠٠ مل', color_name: 'بني دافئ', color_hex: '#9A6B42', stock_quantity: 9 },
      { id: 802, size: '٥٠ مل', color_name: 'بني دافئ', color_hex: '#9A6B42', stock_quantity: 12 },
    ],
  },
  {
    id: 9,
    title: 'كريم جسم مخمري',
    description:
      'كريم جسم غني بزبدة الشيا وزيت الأرغان، يمنح بشرتك نعومة مخملية ورائحة دافئة تدوم.',
    category_id: 'care',
    images: [img('4202326'), img('4612149')],
    price: 390,
    old_price: 470,
    rating: 4.7,
    reviews_count: 19,
    specs: {
      fabric: 'زبدة شيا + زيت أرغان، خالٍ من البارابين',
      care: 'يُستخدم على بشرة نظيفة بعد الاستحمام',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل',
      origin: 'تركيبة حصرية من الجوهرة',
    },
    variations: [
      { id: 901, size: '٢٠٠ مل', color_name: 'حليبي', color_hex: '#F3EDE2', stock_quantity: 15 },
    ],
  },
  {
    id: 10,
    title: 'عطر زهري فاخر',
    description:
      'عطر بنفحات زهرية ناعمة ولمسة مسك دافئة، بتركيبة أنيقة ترافقك من الصباح حتى المساء.',
    category_id: 'care',
    images: [img('20591019'), img('20591026')],
    price: 950,
    is_new: true,
    rating: 4.8,
    reviews_count: 11,
    specs: {
      fabric: 'تركيبة عطرية مركزة بنفحات زهرية ومسك',
      care: 'يُرش من مسافة مناسبة ويُحفظ بعيداً عن الشمس',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل',
      origin: 'تركيبة حصرية من الجوهرة',
    },
    variations: [
      { id: 1001, size: '٥٠ مل', color_name: 'زجاجة شفافة', color_hex: '#D8D5D0', stock_quantity: 10 },
      { id: 1002, size: '١٠٠ مل', color_name: 'زجاجة شفافة', color_hex: '#D8D5D0', stock_quantity: 8 },
    ],
  },
  {
  id: 11,
  title: 'سليبر أطفال مخملي ناعم',
  description:
  'سليبر أطفال بخامة مخملية ناعمة ونعل مريح، مناسب للحركة والراحة داخل المنزل.',
  category_id: 'children',
    images: [img('6632921'), img('6862854')],
    price: 290,
    old_price: 380,
    rating: 4.6,
    reviews_count: 16,
    specs: {
      fabric: 'مخمل ناعم بنعل قطني مبطن',
      care: 'غسيل يدوي بماء بارد، يجف في الظل',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل',
      origin: 'تصميم حصري من الجوهرة',
    },
    variations: [
      { id: 1101, size: 'S', color_name: 'بيج', color_hex: '#D6C5B3', stock_quantity: 6 },
      { id: 1102, size: 'M', color_name: 'بيج', color_hex: '#D6C5B3', stock_quantity: 8 },
      { id: 1103, size: 'L', color_name: 'رمادي', color_hex: '#8A8580', stock_quantity: 5 },
    ],
  },
  {
  id: 12,
  title: 'طقم شتوي ناعم للأطفال',
  description:
  'طقم مريح للأطفال بخامات ناعمة وتفاصيل دافئة، مناسب لأيام الشتاء والراحة في المنزل.',
  category_id: 'children',
    images: [img('10625159'), img('40449262')],
    price: 640,
    rating: 4.7,
    reviews_count: 9,
    specs: {
      fabric: 'بطانية قطنية مبطنة + سليبر مخمل',
      care: 'غسيل آلي على برنامج ناعم',
      shipping: 'شحن خلال ٣ - ٥ أيام عمل',
      origin: 'تجميعة حصرية من الجوهرة',
    },
    variations: [
      { id: 1201, size: 'مقاس واحد', color_name: 'كريمي', color_hex: '#F3EDE2', stock_quantity: 4 },
      { id: 1202, size: 'مقاس واحد', color_name: 'بني كراميل', color_hex: '#A9744F', stock_quantity: 3 },
    ],
  },
];

// Supplied customer quotes; the 5-star ratings are provisional because original scores were not provided.
export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 1,
    productId: null,
    productTitle: 'شنطة',
    reviewerName: 'ندا ع.',
    rating: 5,
    comment: 'شنطة خامتها جميلة أوي وسعرها بره أغلى من عندك على فكرة.',
    createdAt: null,
    isApproved: true,
    categorySlug: 'accessories',
  },
  {
    id: 2,
    productId: null,
    productTitle: 'شنط وشرابات',
    reviewerName: 'عميلة متجر',
    rating: 5,
    comment: 'ما شاء الله الشنطة تحفة والشرابات تحفة بجد.',
    createdAt: null,
    isApproved: true,
    categorySlug: 'accessories',
  },
  {
    id: 3,
    productId: null,
    productTitle: 'تجربة الشراء والتعامل',
    reviewerName: 'شروق ف.',
    rating: 5,
    comment: 'من يوم لما اتعاملت معاكي ملقتش عندك أي حاجة مش كويسة، اللهم بارك على كل حاجة وكفاية أسلوبك ومعاملتك.',
    createdAt: null,
    isApproved: true,
    categorySlug: null,
  },
  {
    id: 4,
    productId: null,
    productTitle: 'باديهات واسترتش',
    reviewerName: 'أم سما',
    rating: 5,
    comment: 'ما شاء الله تبارك الله الباديهات تحفة والاسترتش كمان والله خامته أحلى من اللي شوفتها قبل كده.',
    createdAt: null,
    isApproved: true,
    categorySlug: 'scarves',
  },
  {
    id: 5,
    productId: null,
    productTitle: 'منتجات العناية',
    reviewerName: 'عميلة عناية',
    rating: 5,
    comment: 'جميل أوي ومفعوله رهيب وبيفرق جداً بجد.',
    createdAt: null,
    isApproved: true,
    categorySlug: 'care',
  },
];

export const reviews: Review[] = [
  { id: 1, product_id: 1, author: 'سارة م.', rating: 5, comment: 'الأساور أجمل بكثير من الصور، لمعتها راقية مش مبالغ فيها. تستحق كل جنيه.', date: '٢٠٢٦-١١-١٤' },
  { id: 2, product_id: 1, author: 'نور أحمد', rating: 5, comment: 'لبستها كل يوم من أسبوع ولازالت كأنها جديدة. الجودة ممتازة.', date: '٢٠٢٦-١٠-٣٠' },
  { id: 3, product_id: 1, author: 'هدى ك.', rating: 4, comment: 'جميلة جداً، أتمنى يقدموا مقاسات أوسع للمعصم.', date: '٢٠٢٦-١٠-١٢' },
  { id: 4, product_id: 2, author: 'منى س.', rating: 5, comment: 'الخاتم ناعم وأنيق، الحجر لامع ومقاسه مطابق تماماً.', date: '٢٠٢٦-١١-٢٢' },
  { id: 5, product_id: 5, author: 'دينا ر.', rating: 5, comment: 'الحرير ناعم فعلاً ويسجد بشكل حلو على الوش. طلبت لونين.', date: '٢٠٢٦-١٢-٠١' },
  { id: 6, product_id: 5, author: 'أمل ف.', rating: 4, comment: 'طرحة فخمة، بس كانت نفسني لون أغمق شوية.', date: '٢٠٢٦-١١-٠٨' },
  { id: 7, product_id: 6, author: 'ياسمين ع.', rating: 5, comment: 'التطريز دقيق والشال دافي وتقيل بالشكل الفخم.', date: '٢٠٢٦-١١-١٩' },
  { id: 8, product_id: 8, author: 'خديجة ب.', rating: 5, comment: 'عبق العطر راقي وثابت من الصباح للمساء. وصلني بتغليف هدية.', date: '٢٠٢٦-١٢-٠٣' },
  { id: 9, product_id: 8, author: 'سلمى ط.', rating: 4, comment: 'ريحة حلوة جداً، أتمنى يوفروا حجم أكبر من ١٠٠ مل.', date: '٢٠٢٦-١١-٢٥' },
  { id: 10, product_id: 9, author: 'ريم ن.', rating: 5, comment: 'الكريم مخملي على البشرة وريحته هادية. هعيد شراءه أكيد.', date: '٢٠٢٦-١٢-٠٥' },
  { id: 11, product_id: 11, author: 'فاطمة ح.', rating: 4, comment: 'السليبر مريح ودافي، مقاسه مطابق للجدول.', date: '٢٠٢٦-١١-٢٨' },
  { id: 12, product_id: 12, author: 'ليلى ع.', rating: 5, comment: 'الطقم جمل جداً والبطانية ناعمة. اشتريته هدية لأمي وعجبتها.', date: '٢٠٢٦-١٢-٠٢' },
];

export function getProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getCategory(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getProductReviews(productId: number): Review[] {
  return reviews.filter((r) => r.product_id === productId);
}

function isValidCustomerReview(review: CustomerReview): boolean {
  if (!review || typeof review !== 'object') return false;

  const hasSafeDate =
    review.createdAt === null ||
    (typeof review.createdAt === 'string' &&
      review.createdAt.length <= 40 &&
      Number.isFinite(Date.parse(review.createdAt)));
  const hasValidProductId =
    review.productId === null ||
    (Number.isSafeInteger(review.productId) && review.productId > 0);
  const hasValidCategory =
    review.categorySlug === null ||
    categories.some((category) => category.id === review.categorySlug);

  return (
    Number.isSafeInteger(review.id) &&
    review.id > 0 &&
    hasValidProductId &&
    hasValidCategory &&
    typeof review.productTitle === 'string' &&
    review.productTitle.trim().length > 0 &&
    review.productTitle.length <= 120 &&
    typeof review.reviewerName === 'string' &&
    review.reviewerName.trim().length > 0 &&
    review.reviewerName.length <= 80 &&
    typeof review.comment === 'string' &&
    review.comment.trim().length > 0 &&
    review.comment.length <= 1200 &&
    Number.isFinite(review.rating) &&
    review.rating >= 0 &&
    review.rating <= 5 &&
    typeof review.isApproved === 'boolean' &&
    hasSafeDate
  );
}

export function getWeeklyFeaturedReviews(
  customerReviews: CustomerReview[],
  limit = 3,
): CustomerReview[] {
  const safeLimit = Number.isFinite(limit)
    ? Math.min(10, Math.max(0, Math.floor(limit)))
    : 3;
  if (safeLimit === 0 || !Array.isArray(customerReviews)) return [];

  const eligibleReviews = customerReviews
    .filter(
      (review): review is CustomerReview =>
        isValidCustomerReview(review) &&
        review.isApproved &&
        review.rating >= 4.7,
    )
    .sort((a, b) => {
      const ratingOrder = b.rating - a.rating;
      if (ratingOrder !== 0) return ratingOrder;
      return (b.createdAt ? Date.parse(b.createdAt) : 0) -
        (a.createdAt ? Date.parse(a.createdAt) : 0) || a.id - b.id;
    });

  if (eligibleReviews.length === 0) return [];

  const now = new Date();
  const weekDate = new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()),
  );
  const weekday = weekDate.getUTCDay() || 7;
  weekDate.setUTCDate(weekDate.getUTCDate() + 4 - weekday);
  const weekYear = weekDate.getUTCFullYear();
  const firstDayOfWeekYear = Date.UTC(weekYear, 0, 1);
  const weekNumber = Math.ceil(
    ((weekDate.getTime() - firstDayOfWeekYear) / 86400000 + 1) / 7,
  );
  const firstIndex = (weekYear * 53 + weekNumber) % eligibleReviews.length;
  const count = Math.min(safeLimit, eligibleReviews.length);

  return Array.from(
    { length: count },
    (_, index) => eligibleReviews[(firstIndex + index) % eligibleReviews.length],
  );
}

export function uniqueSizes(list: Product[]): string[] {
  const set = new Set<string>();
  list.forEach((p) => p.variations.forEach((v) => set.add(v.size)));
  return Array.from(set);
}

export function uniqueColors(list: Product[]): { name: string; hex: string }[] {
  const map = new Map<string, string>();
  list.forEach((p) =>
    p.variations.forEach((v) => {
      if (!map.has(v.color_name)) map.set(v.color_name, v.color_hex);
    })
  );
  return Array.from(map, ([name, hex]) => ({ name, hex }));
}
