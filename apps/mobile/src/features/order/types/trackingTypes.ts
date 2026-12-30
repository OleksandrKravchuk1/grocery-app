export type CourierRatingProps = {
  visible: boolean;
  /** 0 means not rated. */
  rating: number;
  onRate: (rating: number) => void;
  onConfirm: () => void;
};
