export type FooterGroup = {
  title: string;
  links: string[];
};

export type CtrlPanelFooterProps = {
  toggleCollapse: () => void;
};

export type CtrlDisplayProps = {
  category: string;
};
