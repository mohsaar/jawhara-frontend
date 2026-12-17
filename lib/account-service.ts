import { getProduct } from '@/lib/mock-data';

export type LoyaltyCode = {
  code: string;
  title: string;
  description: string;
  minimumOrder: number;
  expiresAt: string;
  milestone: number;
};

export type AccountAddress = {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  city: string;
  governorate: string;
  country: string;
  street: string;
  isDefault: boolean;
};

export type AccountProfile = {
  name: string;
  email: string;
  phone: string;
};

export type AccountOrderLine = {
  productId: number;
  variationId: number;
  title: string;
  image: string;
  size: string;
  color: string;
  quantity: number;
  unitPrice: number;
};

export type AccountOrder = {
  id: string;
  date: string;
  status: 'قيد المعالجة' | 'تم الشحن' | 'تم التوصيل';
  total: number;
  items: AccountOrderLine[];
};

export type AccountSnapshot = {
  profile: AccountProfile;
  addresses: AccountAddress[];
  orders: AccountOrder[];
  wishlistProductIds: number[];
};

export type CompletedOrderScenario = 0 | 1 | 2 | 3;

export interface AccountService {
  getSnapshot(): Promise<AccountSnapshot>;
  updateProfile(profile: AccountProfile): Promise<AccountProfile>;
  setDefaultAddress(addressId: string): Promise<void>;
  addAddress(address: Omit<AccountAddress, 'id' | 'isDefault'>): Promise<AccountAddress>;
  removeWishlistItem(productId: number): Promise<void>;
}

const profile: AccountProfile = {
  name: 'سارة أحمد',
  email: 'sara.ahmed@example.com',
  phone: '01012345678',
};

const addresses: AccountAddress[] = [
  {
    id: 'mansoura-home',
    label: 'المنزل',
    fullName: 'سارة أحمد',
    phone: '01012345678',
    city: 'المنصورة',
    governorate: 'الدقهلية',
    country: 'مصر',
    street: 'شارع الجمهورية، حي الجامعة، عمارة ١٢',
    isDefault: true,
  },
  {
    id: 'talkha-family',
    label: 'بيت العائلة',
    fullName: 'سارة أحمد',
    phone: '01012345678',
    city: 'طلخا',
    governorate: 'الدقهلية',
    country: 'مصر',
    street: 'شارع صلاح سالم، بجوار محطة القطار',
    isDefault: false,
  },
  {
    id: 'bilqas-work',
    label: 'عنوان إضافي',
    fullName: 'سارة أحمد',
    phone: '01012345678',
    city: 'بلقاس',
    governorate: 'الدقهلية',
    country: 'مصر',
    street: 'شارع المركز، بجوار مجلس المدينة',
    isDefault: false,
  },
];

const orderTemplates: AccountOrder[] = [
  {
    id: 'JW-26120641',
    date: '2026-12-06',
    status: 'تم التوصيل',
    total: 1410,
    items: [
      { productId: 5, variationId: 502, title: 'طرحة حرير سادة', image: getProduct(5)?.images[0] ?? '', size: 'مقاس واحد', color: 'بيج', quantity: 1, unitPrice: 560 },
      { productId: 1, variationId: 101, title: 'طقم أساور ذهبية متدلية', image: getProduct(1)?.images[0] ?? '', size: 'مقاس واحد', color: 'ذهبي', quantity: 1, unitPrice: 850 },
    ],
  },
  {
    id: 'JW-26112518',
    date: '2026-11-25',
    status: 'تم التوصيل',
    total: 1290,
    items: [
      { productId: 8, variationId: 801, title: 'عطر شرقي فاخر', image: getProduct(8)?.images[0] ?? '', size: '١٠٠ مل', color: 'بني دافئ', quantity: 1, unitPrice: 1250 },
    ],
  },
  {
    id: 'JW-26111173',
    date: '2026-11-11',
    status: 'تم التوصيل',
    total: 610,
    items: [
      { productId: 11, variationId: 1101, title: 'سليبر أطفال مخملي ناعم', image: getProduct(11)?.images[0] ?? '', size: 'S', color: 'بيج', quantity: 2, unitPrice: 290 },
    ],
  },
  {
    id: 'JW-26121805',
    date: '2026-12-18',
    status: 'قيد المعالجة',
    total: 940,
    items: [
      { productId: 7, variationId: 701, title: 'طرحة مطبوعة عصرية', image: getProduct(7)?.images[0] ?? '', size: 'مقاس واحد', color: 'أزرق سماوي', quantity: 1, unitPrice: 480 },
      { productId: 9, variationId: 901, title: 'كريم جسم مخمري', image: getProduct(9)?.images[0] ?? '', size: '٢٠٠ مل', color: 'حليبي', quantity: 1, unitPrice: 390 },
    ],
  },
];

export function createPreviewSnapshot(completedOrders: CompletedOrderScenario): AccountSnapshot {
  const completed = orderTemplates.slice(0, completedOrders).map((order) => ({
    ...order,
    status: 'تم التوصيل' as const,
  }));
  const activeOrder = completedOrders === 0 ? [] : [
    {
      ...orderTemplates[3],
      status: completedOrders >= 3 ? 'قيد المعالجة' as const : 'تم الشحن' as const,
    },
  ];

  return {
    profile: { ...profile },
    addresses: addresses.map((address) => ({ ...address })),
    orders: [...activeOrder, ...completed].sort((a, b) => b.date.localeCompare(a.date)),
    wishlistProductIds: [5, 8, 11],
  };
}

export const previewAccountService: AccountService = {
  async getSnapshot() {
    return createPreviewSnapshot(3);
  },
  async updateProfile(nextProfile) {
    return { ...nextProfile };
  },
  async setDefaultAddress() {},
  async addAddress(address) {
    return { ...address, id: `preview-${Date.now()}`, isDefault: false };
  },
  async removeWishlistItem() {},
};

type LaravelAccountEndpoints = {
  snapshot: string;
  profile: string;
  addresses: string;
  wishlist: string;
};

export class LaravelAccountService implements AccountService {
  constructor(
    private readonly baseUrl: string,
    private readonly endpoints: LaravelAccountEndpoints = {
      snapshot: '/api/account',
      profile: '/api/account/profile',
      addresses: '/api/account/addresses',
      wishlist: '/api/account/wishlist',
    }
  ) {
    if (!baseUrl) throw new Error('NEXT_PUBLIC_LARAVEL_API_URL is required to use LaravelAccountService.');
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await fetch(new URL(path, this.baseUrl), {
      ...init,
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...init.headers,
      },
    });

    if (response.status === 401) throw new Error('AUTH_REQUIRED');
    if (!response.ok) throw new Error(`ACCOUNT_API_ERROR_${response.status}`);
    if (response.status === 204) return undefined as T;
    return response.json() as Promise<T>;
  }

  getSnapshot() {
    return this.request<AccountSnapshot>(this.endpoints.snapshot);
  }

  updateProfile(profileData: AccountProfile) {
    return this.request<AccountProfile>(this.endpoints.profile, {
      method: 'PATCH',
      body: JSON.stringify(profileData),
    });
  }

  async setDefaultAddress(addressId: string) {
    await this.request<void>(`${this.endpoints.addresses}/${encodeURIComponent(addressId)}/default`, { method: 'PATCH' });
  }

  addAddress(address: Omit<AccountAddress, 'id' | 'isDefault'>) {
    return this.request<AccountAddress>(this.endpoints.addresses, {
      method: 'POST',
      body: JSON.stringify(address),
    });
  }

  async removeWishlistItem(productId: number) {
    await this.request<void>(`${this.endpoints.wishlist}/${productId}`, { method: 'DELETE' });
  }
}
