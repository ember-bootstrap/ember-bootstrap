export interface TitleSignature {
  Args: {
    controls?: string;
    collapsed?: boolean;
    disabled?: boolean;
    onClick?: () => void;
  };
  Blocks: {
    default: [];
  };
  Element: HTMLHeadingElement;
}

export interface TitleTemplateSignature {
  Args: {
    controls?: string;
    collapsed?: boolean;
    disabled?: boolean;
    onClick: (event: PointerEvent) => void;
  };
  Blocks: {
    default: [];
  };
  Element: HTMLHeadingElement;
}
