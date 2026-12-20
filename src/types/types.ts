import { artData } from "../data/app-data";
import type { Dispatch, SetStateAction } from "react";

export type FooterGroup = {
  title: string;
  links: string[];
};

export type ArtworkProps = {
  currentCategory: string | null;
  setCurrentCategory: Dispatch<SetStateAction<string | null>>;
  currentArtwork: number;
  setCurrentArtwork: Dispatch<SetStateAction<number>>;
};

export type CtrlPanelFooterProps = {
  toggleCollapse: () => void;
};

export type CtrlDisplayProps = Pick<
  ArtworkProps,
  "currentArtwork" | "setCurrentArtwork"
> & {
  categoryName: keyof typeof artData;
};
