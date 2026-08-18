import { SiteHeader } from "@/components/sites/cobragolf-com-4c4b1137/shared/SiteHeader";
import { SiteFooter } from "@/components/sites/cobragolf-com-4c4b1137/shared/SiteFooter";
import { CookieNotice } from "@/components/sites/cobragolf-com-4c4b1137/shared/CookieNotice";
import { ChatBubble } from "@/components/sites/cobragolf-com-4c4b1137/shared/ChatBubble";
import { FF33Tool } from "@/components/sites/cobragolf-com-4c4b1137/pages-ff33-e2156b5d/FF33Tool";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const fitterMode = Boolean(params.fitter);

  return (
    <>
      <SiteHeader />
      <main>
        <FF33Tool fitterMode={fitterMode} />
      </main>
      <SiteFooter />
      <ChatBubble />
      <CookieNotice />
    </>
  );
}
