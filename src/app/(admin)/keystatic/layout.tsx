import KeystaticApp from "./keystatic";

/**
 * The admin UI lives in the layout so it stays mounted while the address changes inside /keystatic.
 * The page itself is empty; it is still rendered so Next.js can validate the route.
 */
export default function KeystaticLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <KeystaticApp />
      {children}
    </>
  );
}
