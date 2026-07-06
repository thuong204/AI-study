import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
  type BottomSheetBackdropProps,
  type BottomSheetModalProps,
} from '@gorhom/bottom-sheet';
import { forwardRef, useCallback, type ReactNode } from 'react';

import { useTheme } from '@/lib/theme';

export interface BottomSheetProps extends Partial<
  Omit<BottomSheetModalProps, 'children'>
> {
  children: ReactNode;
}

export type BottomSheetRef = BottomSheetModal;

/**
 * Themed wrapper over @gorhom/bottom-sheet. Control it with a ref:
 * `sheetRef.current?.present()` / `.dismiss()`.
 */
export const BottomSheet = forwardRef<BottomSheetModal, BottomSheetProps>(
  function BottomSheet({ children, ...props }, ref) {
    const { colors } = useTheme();

    const renderBackdrop = useCallback(
      (backdropProps: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...backdropProps}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          opacity={0.5}
        />
      ),
      [],
    );

    return (
      <BottomSheetModal
        ref={ref}
        backdropComponent={renderBackdrop}
        enableDynamicSizing
        handleIndicatorStyle={{ backgroundColor: colors.muted }}
        backgroundStyle={{ backgroundColor: colors.card }}
        {...props}
      >
        <BottomSheetView className="px-5 pb-8 pt-2">{children}</BottomSheetView>
      </BottomSheetModal>
    );
  },
);
