import { useEffect } from "react";

const SITE = "Levion Studio";
const DEFAULT = `${SITE} — Design, development & growth marketing`;

export const usePageTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : DEFAULT;
  }, [title]);
};
