import UI from "@/content/i18n/ui.my.json";

const MY = UI as Record<string, string>;
/** Burmese for an interface string, or undefined. */
export const uiMy = (en: string): string | undefined => MY[en];

/**
 * Interface text in English and Burmese. Both are rendered and CSS shows the one the visitor chose,
 * so it works in server and client components without a flash. Strings without a translation stay English.
 */
export default function T({ en }: { en: string }) {
  const my = MY[en];
  if (!my) return <>{en}</>;
  return (
    <>
      <span className="ui-en">{en}</span>
      <span className="ui-my" lang="my">{my}</span>
    </>
  );
}
