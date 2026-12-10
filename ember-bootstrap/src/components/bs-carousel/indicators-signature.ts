export interface CarouselIndicatorsSignature {
  Args: {
    currentIndex: number;
    indicators: unknown[];
    toSlide: (index: number) => void;
  };
}
