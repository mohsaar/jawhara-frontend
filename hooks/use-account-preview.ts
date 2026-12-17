'use client';

import { useCallback, useState } from 'react';
import {
  type AccountAddress,
  type AccountProfile,
  type CompletedOrderScenario,
  createPreviewSnapshot,
  previewAccountService,
} from '@/lib/account-service';

const unlockedCodes = (completed: CompletedOrderScenario) => [
  ...(completed === 0 ? ['JAWHARA10'] : []),
  ...(completed >= 2 ? ['JAWHARA15'] : []),
  ...(completed >= 3 ? ['FREESHIP3'] : []),
];

export function useAccountPreview() {
  const [completedOrders, setCompletedOrders] = useState<CompletedOrderScenario>(3);
  const [snapshot, setSnapshot] = useState(() => createPreviewSnapshot(3));
  const [newlyUnlocked, setNewlyUnlocked] = useState<string[]>([]);

  const selectScenario = useCallback((next: CompletedOrderScenario) => {
    const previousCodes = unlockedCodes(completedOrders);
    setCompletedOrders(next);
    setNewlyUnlocked(next > completedOrders
      ? unlockedCodes(next).filter((code) => !previousCodes.includes(code))
      : []);
    setSnapshot((current) => ({
      ...createPreviewSnapshot(next),
      profile: current.profile,
      addresses: current.addresses,
      wishlistProductIds: current.wishlistProductIds,
    }));
  }, [completedOrders]);

  const saveProfile = useCallback(async (profile: AccountProfile) => {
    const updated = await previewAccountService.updateProfile(profile);
    setSnapshot((current) => ({ ...current, profile: updated }));
  }, []);

  const setDefaultAddress = useCallback(async (addressId: string) => {
    await previewAccountService.setDefaultAddress(addressId);
    setSnapshot((current) => ({
      ...current,
      addresses: current.addresses.map((address) => ({
        ...address,
        isDefault: address.id === addressId,
      })),
    }));
  }, []);

  const removeWishlistItem = useCallback(async (productId: number) => {
    await previewAccountService.removeWishlistItem(productId);
    setSnapshot((current) => ({
      ...current,
      wishlistProductIds: current.wishlistProductIds.filter((id) => id !== productId),
    }));
  }, []);

  const addAddress = useCallback(async (address: Omit<AccountAddress, 'id' | 'isDefault'>) => {
    const savedAddress = await previewAccountService.addAddress(address);
    setSnapshot((current) => ({ ...current, addresses: [...current.addresses, savedAddress] }));
  }, []);

  return {
    completedOrders,
    snapshot,
    newlyUnlocked,
    selectScenario,
    saveProfile,
    setDefaultAddress,
    removeWishlistItem,
    addAddress,
  };
}
