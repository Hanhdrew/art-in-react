import { artData } from "../data/app-data";
import type { Dispatch, SetStateAction } from "react";

export type FooterGroup = {
  title: string;
  links: string[];
};

export type ArtworkProps = {
  currentCategory: ArtCategory | null;
  setCurrentCategory: Dispatch<SetStateAction<ArtCategory | null>>;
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

export type ArtCategory = keyof typeof artData;
