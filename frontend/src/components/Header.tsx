import { AccountButton } from "./Account";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useRef } from "react";
import { Icon } from "../dashboard/Icon";
import {
  FEATURE_LANDINGS,
  SEO_LOCALES,
  getLocaleByI18nCode,
  getLocaleByPath,
} from "../../../shared/seo";
import "./header.css";

export function Header() {
  const { t, i18n } = useTranslation(),
    zh = i18n.language.startsWith("zh"),
    navigate = useNavigate(),
    { pathname } = useLocation(),
    resourcesRef = useRef<HTMLDetailsElement>(null);

  const activeRouteLocale = getLocaleByPath(pathname);
  const currentLocale = activeRouteLocale ?? getLocaleByI18nCode(i18n.language);
  const homePath = activeRouteLocale?.path ?? currentLocale.path;

  const closeResources = () => {
    if (resourcesRef.current) {
      resourcesRef.current.open = false;
    }
  };

  const handleLanguageChange = (nextCode: string) => {
    const target = getLocaleByI18nCode(nextCode);
    void i18n.changeLanguage(target.i18nCode);
    if (activeRouteLocale) {
      navigate(target.path);
    }
  };

  return (
    <header className="public-header">
      <div className="public-header-inner">
        <Link to={homePath} className="public-brand">
          <span>
            <Icon name="mail" size={20} />
          </span>
          Vmail
        </Link>
        <nav
          className="public-nav"
          aria-label={zh ? "主导航" : "Main navigation"}
        >
          <NavLink to={homePath} end>
            {zh ? "临时邮箱" : "Inbox"}
          </NavLink>
          <NavLink to="/api-docs">{zh ? "API 文档" : "API docs"}</NavLink>
          <details className="public-resources" ref={resourcesRef}>
            <summary>
              {zh ? "资源" : "Resources"}
              <svg
                className="resources-chevron"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <div>
              {FEATURE_LANDINGS.map((feature) => (
                <Link
                  key={feature.slug}
                  to={feature.path}
                  onClick={closeResources}
                >
                  {feature.eyebrow}
                </Link>
              ))}
              <Link to="/about" onClick={closeResources}>
                {t("About")}
              </Link>
              <Link to="/privacy" onClick={closeResources}>
                {t("Privacy")}
              </Link>
              <Link to="/terms" onClick={closeResources}>
                {t("Terms")}
              </Link>
              <a
                href="https://github.com/oiov/vmail"
                target="_blank"
                rel="noreferrer"
                onClick={closeResources}
              >
                GitHub ↗
              </a>
            </div>
          </details>
        </nav>
        <div className="public-actions">
          <select
            aria-label={zh ? "选择语言" : "Language"}
            value={currentLocale.i18nCode}
            onChange={(e) => handleLanguageChange(e.target.value)}
          >
            {SEO_LOCALES.map((locale) => (
              <option value={locale.i18nCode} key={locale.i18nCode}>
                {locale.nativeName}
              </option>
            ))}
          </select>
          <AccountButton />
          <a
            className="public-github-star"
            href="https://github.com/oiov/vmail"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              zh ? "在 GitHub 上为 Vmail 点 Star" : "Star Vmail on GitHub"
            }
            title="Star on GitHub"
          >
            <img src="/brand/github.svg" width="18" height="18" alt="" />
            <span>Star</span>
          </a>
        </div>
      </div>
    </header>
  );
}
