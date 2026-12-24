import type { ImageKey } from "@/config/images";
import { Photo } from "./photo";

/** A big photo of water that answers a question, with a card of controls. `answer` pops when it changes. */
export function Question({
  id,
  image,
  title,
  answer,
  water,
  first,
  children,
}: {
  /** For links straight to it. */
  id?: string;
  image: ImageKey;
  title: string;
  answer: string;
  /** What's between you and the photo. */
  water?: React.ReactNode;
  /** Near the top of its page, so the photo loads straight away. */
  first?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-wet="" className="relative bg-pool">
      <div className="absolute inset-0 overflow-clip">
        <Photo
          image={image}
          still
          preload={first}
          sizes="(width < 901px) 230vw, 100vw"
          className="h-full"
        />
        {water}
      </div>
      <div className="relative flex min-h-[clamp(700px,62vw,1040px)] flex-wrap items-end justify-between gap-8 px-gutter py-[clamp(44px,5vw,90px)]">
        <div className="min-h-[330px] max-w-[760px] flex-[1_1_100%] self-start wide:min-h-[clamp(180px,20vw,330px)] wide:flex-[1_1_420px]">
          <h2 className="inline-block rounded-2xl bg-white px-[.6em] pt-[.35em] pb-[.4em] round text-[clamp(27px,2.5vw,44px)] leading-[1.05]">
            {title}
          </h2>
          <p aria-live="polite" className="float mt-4 round text-big">
            <span key={answer} className="inline-block animate-pop">
              {answer}
            </span>
          </p>
        </div>
        <div className="flex-[1_1_100%] rounded-[30px] bg-white p-[clamp(22px,2.4vw,36px)] max-wide:-mx-2 wide:flex-[0_1_548px]">
          {children}
        </div>
      </div>
    </section>
  );
}
