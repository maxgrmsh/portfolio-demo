import { exitPreview } from "@/app/actions/preview";
import { Button } from "@/components/Button/Button";
import { getPreview } from "@/lib/preview";

/**
 * Bar above the header, only in preview mode: what you see and the "Вийти з превʼю" button.
 * Exit is a form (Server Action), not a link: links are prefetched and would end preview by themselves.
 */
export async function PreviewBanner() {
  const preview = await getPreview();
  if (preview.status === "off") return null;

  const text =
    preview.status === "no-access"
      ? "Режим превʼю: увійдіть в адмінку /keystatic, щоб бачити чернетки. Зараз видно лише опубліковане."
      : preview.remote
        ? "Режим превʼю: на сторінках кейсів видно чернетки й зміни з GitHub ще до деплою."
        : "Режим превʼю: на сторінках кейсів видно чернетки.";

  return (
    <div role="status" className="bg-accent text-ink">
      <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-4 px-4 py-3">
        <p className="font-mono text-caption uppercase">{text}</p>
        <form action={exitPreview}>
          <Button type="submit" variant="secondary">
            Вийти з превʼю
          </Button>
        </form>
      </div>
    </div>
  );
}
