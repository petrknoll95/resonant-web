import { GlobalNav } from "@/components/global-nav";

export default function StyleguideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GlobalNav fixed />
      {children}
    </>
  );
}
