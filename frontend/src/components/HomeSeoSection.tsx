import { Link } from "react-router-dom";
import { FEATURE_LANDINGS, type SeoLocaleConfig } from "../../../shared/seo";

export function HomeSeoSection({ locale }: { locale: SeoLocaleConfig }) {
  return (
    <section
      aria-labelledby="vmail-overview-heading"
      className="home-seo-section mx-auto w-full max-w-[1440px] px-4 pb-10 pt-10 text-zinc-200 md:px-10"
    >
      <div className="rounded-xl border border-[#344039] bg-[#242c27]/80 p-6 md:p-8">
        <div className="max-w-3xl">
          <h2
            id="vmail-overview-heading"
            className="text-xl font-semibold text-white md:text-2xl"
          >
            {locale.h1}
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#b3c2b8]">
            {locale.summary}
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {locale.highlights.map((item) => {
            const content = (
              <>
                <h3 className="text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#9eaea3]">
                  {item.description}
                </p>
              </>
            );

            return item.href ? (
              <Link
                key={item.title}
                to={item.href}
                className="block rounded-lg border border-[#38453c] bg-[#1e2621] p-4 transition-colors hover:border-[#6da887]"
              >
                {content}
              </Link>
            ) : (
              <div
                key={item.title}
                className="rounded-lg border border-[#38453c] bg-[#1e2621] p-4"
              >
                {content}
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-[#38453c] bg-[#1e2621] p-5">
            <h2 className="text-base font-semibold text-white">
              {locale.stepsTitle}
            </h2>
            <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-6 text-[#b3c2b8]">
              {locale.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="rounded-lg border border-[#38453c] bg-[#1e2621] p-5">
            <h2 className="text-base font-semibold text-white">
              {locale.faqTitle}
            </h2>
            <div className="mt-3 divide-y divide-[#344039]">
              {locale.faqs.map((faq) => (
                <details key={faq.question} className="group py-2.5">
                  <summary className="cursor-pointer list-none text-sm font-medium text-zinc-100 hover:text-[#9bd8b3]">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-xs leading-6 text-[#9eaea3]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#344039] pt-5 text-xs text-[#9eaea3]">
          {FEATURE_LANDINGS.map((feature) => (
            <Link
              key={feature.slug}
              to={feature.path}
              className="hover:text-[#b7e4c2] hover:underline"
            >
              {feature.h1}
            </Link>
          ))}
          <Link
            to="/api-docs"
            className="hover:text-[#b7e4c2] hover:underline"
          >
            Temp Mail REST API
          </Link>
        </div>
      </div>
    </section>
  );
}
