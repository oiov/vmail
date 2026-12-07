import { Link } from "react-router-dom";
import {
  FEATURE_LANDINGS,
  type FeatureLandingConfig,
} from "../../../shared/seo";
import { CopyButton } from "../components/CopyButton";
import { trackEvent } from "../lib/analytics";

export function FeatureLanding({ feature }: { feature: FeatureLandingConfig }) {
  const siblings = FEATURE_LANDINGS.filter((item) => item.slug !== feature.slug);
  const isExternalSecondary = feature.secondaryCtaHref?.startsWith("http");

  return (
    <main className="mx-auto w-full max-w-5xl px-5 pb-20 pt-28 text-white md:px-10">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs text-[#9eaea3]"
      >
        <Link to="/" className="hover:text-white">
          Vmail
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-zinc-300">{feature.h1}</span>
      </nav>

      <section className="rounded-2xl border border-[#38453c] bg-[#242c27] p-6 md:p-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#96d8a8]">
          {feature.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl">
          {feature.h1}
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#b7c7bc] md:text-base">
          {feature.lead}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to={feature.ctaHref}
            onClick={() =>
              trackEvent("landing_cta_click", {
                slug: feature.slug,
                target: feature.ctaHref,
              })
            }
            className="rounded-lg bg-[#438461] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4e9971]"
          >
            {feature.ctaLabel}
          </Link>
          {feature.secondaryCtaLabel && feature.secondaryCtaHref && (
            isExternalSecondary ? (
              <a
                href={feature.secondaryCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[#536b5d] px-5 py-2.5 text-sm font-medium text-[#dfece1] transition-colors hover:bg-[#2c3c31]"
              >
                {feature.secondaryCtaLabel} ↗
              </a>
            ) : (
              <Link
                to={feature.secondaryCtaHref}
                className="rounded-lg border border-[#536b5d] px-5 py-2.5 text-sm font-medium text-[#dfece1] transition-colors hover:bg-[#2c3c31]"
              >
                {feature.secondaryCtaLabel}
              </Link>
            )
          )}
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        {feature.highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-[#38453c] bg-[#1e2621] p-5"
          >
            <h2 className="text-base font-semibold text-white">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-[#9eaea3]">
              {item.description}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-10 rounded-xl border border-[#38453c] bg-[#1e2621] p-6">
        <h2 className="text-xl font-semibold text-white">
          {feature.stepsTitle}
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#c2d1c7]">
          {feature.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      {feature.codeBlock && (
        <section className="mt-10">
          <h2 className="mb-3 text-xl font-semibold text-white">
            {feature.codeBlock.title}
          </h2>
          <div className="relative rounded-xl border border-[#38453c] bg-black/40 p-5">
            <div className="absolute right-3 top-3">
              <CopyButton
                text={feature.codeBlock.code}
                onCopy={() =>
                  trackEvent("api_docs_copy_code", {
                    source: feature.slug,
                  })
                }
              />
            </div>
            <pre className="overflow-x-auto pr-8 text-xs leading-6 text-[#c7f0d4]">
              <code>{feature.codeBlock.code}</code>
            </pre>
          </div>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold text-white">
          {feature.comparisonTitle}
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#38453c]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#29312c] text-[#9eaea3]">
              <tr>
                <th className="p-4">Capability</th>
                <th className="p-4 text-[#b7e4c2]">Vmail</th>
                <th className="p-4">Typical alternative</th>
              </tr>
            </thead>
            <tbody>
              {feature.comparisonRows.map((row) => (
                <tr
                  key={row.capability}
                  className="border-t border-[#38453c] bg-[#1e2621]"
                >
                  <td className="p-4 font-medium text-white">
                    {row.capability}
                  </td>
                  <td className="p-4 text-[#c7f0d4]">{row.vmail}</td>
                  <td className="p-4 text-[#9eaea3]">{row.typical}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 rounded-xl border border-[#38453c] bg-[#1e2621] p-6">
        <h2 className="text-xl font-semibold text-white">
          Frequently asked questions
        </h2>
        <div className="mt-4 divide-y divide-[#344039]">
          {feature.faqs.map((faq) => (
            <details key={faq.question} className="py-3" open>
              <summary className="cursor-pointer list-none text-sm font-medium text-white">
                {faq.question}
              </summary>
              <p className="mt-2 text-sm leading-6 text-[#9eaea3]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Related Vmail guides
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          {siblings.map((sibling) => (
            <Link
              key={sibling.slug}
              to={sibling.path}
              className="rounded-xl border border-[#38453c] bg-[#242c27] p-4 transition-colors hover:border-[#6da887]"
            >
              <div className="text-sm font-semibold text-white">
                {sibling.h1}
              </div>
              <div className="mt-1 text-xs leading-5 text-[#9eaea3]">
                {sibling.eyebrow}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
