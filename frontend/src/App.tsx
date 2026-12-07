import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState, lazy, Suspense } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
  useLocation,
} from "react-router-dom";
import { Home } from "./pages/Home.tsx";
const DashboardLayout = lazy(() =>
  import("./dashboard/DashboardLayout").then((m) => ({
    default: m.DashboardLayout,
  })),
);
const OverviewPage = lazy(() =>
  import("./dashboard/Pages").then((m) => ({ default: m.OverviewPage })),
);
const AccountPage = lazy(() =>
  import("./dashboard/Pages").then((m) => ({ default: m.AccountPage })),
);
const MailboxesPage = lazy(() =>
  import("./dashboard/Pages").then((m) => ({ default: m.MailboxesPage })),
);
const MessagesPage = lazy(() =>
  import("./dashboard/Pages").then((m) => ({ default: m.MessagesPage })),
);
const MessagePage = lazy(() =>
  import("./dashboard/Pages").then((m) => ({ default: m.MessagePage })),
);
const AdminSettingsPage = lazy(() =>
  import("./dashboard/AdminSettingsPage").then((m) => ({
    default: m.AdminSettingsPage,
  })),
);
const AdminOverviewPage = lazy(() =>
  import("./dashboard/AdminOverviewPage").then((m) => ({
    default: m.AdminOverviewPage,
  })),
);
const OutboundPage = lazy(() =>
  import("./dashboard/OutboundPage").then((m) => ({ default: m.OutboundPage })),
);
const AdminLogsPage = lazy(() =>
  import("./dashboard/AdminLogsPage").then((m) => ({
    default: m.AdminLogsPage,
  })),
);
const ApiKeys = lazy(() =>
  import("./pages/ApiKeys").then((m) => ({ default: m.ApiKeys })),
);
const Admin = lazy(() =>
  import("./pages/Admin").then((m) => ({ default: m.Admin })),
);
import { ApiDocs } from "./pages/ApiDocs.tsx";
import { About } from "./pages/About.tsx";
import { Privacy } from "./pages/Privacy.tsx";
import { Terms } from "./pages/Terms.tsx";
import { StaticPageShell } from "./pages/StaticPageShell.tsx";
import { FeatureLanding } from "./pages/FeatureLanding.tsx";
import { NotFound } from "./pages/NotFound.tsx";
import { ConfigContext, AppConfig } from "./hooks/useConfig.ts";
import { getUnlockStatus, unlockSite } from "./services/api.ts";
import { SiteUnlock } from "./components/SiteUnlock.tsx";
import { Layout } from "./Layout.tsx";
import { FEATURE_LANDINGS, SEO_LOCALES } from "../../shared/seo";
import { useSeoHead } from "./hooks/useSeoHead.ts";

declare global {
  interface Window {
    __VMAIL_CONFIG__?: AppConfig;
  }
}

// 创建一个新的 QueryClient 实例，用于TanStack Query的数据缓存和管理
const queryClient = new QueryClient();

function RouteHeadSync() {
  const { pathname } = useLocation();
  useSeoHead(pathname);
  return null;
}

function App() {
  // AppConfig 状态，可以为 AppConfig 类型或 null
  const [config, setConfig] = useState<AppConfig | null>(() =>
    typeof window !== "undefined" && window.__VMAIL_CONFIG__
      ? window.__VMAIL_CONFIG__
      : null,
  );
  const [isUnlocked, setIsUnlocked] = useState(() =>
    typeof window !== "undefined" && window.__VMAIL_CONFIG__
      ? !window.__VMAIL_CONFIG__.sitePasswordEnabled
      : false,
  );
  const [unlockError, setUnlockError] = useState<string | null>(null);
  const [isUnlocking, setIsUnlocking] = useState(false);

  useEffect(() => {
    if (config) {
      return;
    }
    // 组件挂载后，从后端 /config 接口获取前端配置
    axios.get<AppConfig>("/config").then((res) => {
      setConfig(res.data);
    });
  }, [config]);

  useEffect(() => {
    if (!config) {
      return;
    }

    if (!config.sitePasswordEnabled) {
      setIsUnlocked(true);
      return;
    }

    getUnlockStatus()
      .then((status) => {
        setIsUnlocked(status.unlocked || !status.sitePasswordEnabled);
      })
      .catch(() => {
        setIsUnlocked(false);
      });
  }, [config]);

  const handleUnlock = async (password: string) => {
    setIsUnlocking(true);
    setUnlockError(null);
    try {
      await unlockSite(password);
      setIsUnlocked(true);
    } catch (err: any) {
      setUnlockError(err?.message || "Invalid password");
    } finally {
      setIsUnlocking(false);
    }
  };

  // 在配置加载完成前，显示加载中状态
  if (!config) {
    return (
      <div className="bg-[#1f2023] text-white w-screen h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (config.setupRequired) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-900 p-6 text-white">
        <div className="max-w-lg rounded-xl border border-amber-700/50 p-8">
          <h1 className="mb-4 text-xl font-semibold">
            Vmail setup required / 需要完成升级配置
          </h1>
          <p className="mb-3 text-sm leading-7 text-zinc-300">
            The site operator needs to configure MAILBOX_TOKEN_SECRET.
            站点管理员需要配置邮箱签名密钥才能启用邮箱服务。
          </p>
          <a
            className="text-sm text-cyan-300 underline"
            href="https://github.com/oiov/vmail/blob/main/docs/UPGRADE.md"
          >
            Upgrade instructions / 升级指南
          </a>
        </div>
      </div>
    );
  }
  if (!isUnlocked) {
    return (
      <SiteUnlock
        onUnlock={handleUnlock}
        isUnlocking={isUnlocking}
        error={unlockError}
      />
    );
  }

  return (
    <ConfigContext.Provider value={config}>
      {/* 使用 QueryClientProvider 为应用提供 React Query 功能 */}
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <RouteHeadSync />
          <Suspense
            fallback={
              <div className="min-h-screen bg-[#1d2120] p-10 text-zinc-300">
                Loading…
              </div>
            }
          >
            <Routes>
              {/* 使用 Layout 组件作为所有页面的布局框架 */}
              <Route element={<Layout />}>
                {SEO_LOCALES.map((locale) => (
                  <Route
                    key={locale.path}
                    path={locale.path}
                    element={<Home locale={locale} />}
                  />
                ))}
                {FEATURE_LANDINGS.map((feature) => (
                  <Route
                    key={feature.path}
                    path={feature.path}
                    element={<FeatureLanding feature={feature} />}
                  />
                ))}
                <Route path="/api-docs" element={<ApiDocs />} />
                <Route
                  path="/about"
                  element={
                    <StaticPageShell title="About Vmail.dev">
                      <About />
                    </StaticPageShell>
                  }
                />
                <Route
                  path="/privacy"
                  element={
                    <StaticPageShell title="Privacy Policy">
                      <Privacy />
                    </StaticPageShell>
                  }
                />
                <Route
                  path="/terms"
                  element={
                    <StaticPageShell title="Terms of Service">
                      <Terms />
                    </StaticPageShell>
                  }
                />
                <Route
                  path="/admin"
                  element={<Navigate to="/dashboard/admin/users" replace />}
                />
                <Route path="*" element={<NotFound />} />
              </Route>
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<OverviewPage />} />
                <Route path="keys" element={<ApiKeys />} />
                <Route path="account" element={<AccountPage />} />
                <Route path="mailboxes" element={<MailboxesPage />} />
                <Route path="messages" element={<MessagesPage />} />
                <Route path="outbound" element={<OutboundPage />} />
                <Route path="outbound/:id" element={<OutboundPage />} />
                <Route path="admin/outbound" element={<OutboundPage admin />} />
                <Route
                  path="admin/outbound/:id"
                  element={<OutboundPage admin />}
                />
                <Route
                  path="messages/:mailboxId/:messageId"
                  element={<MessagePage />}
                />
                <Route path="admin/users" element={<Admin />} />
                <Route path="admin" element={<AdminOverviewPage />} />
                <Route path="admin/users/:id" element={<Admin />} />
                <Route path="admin/logs" element={<AdminLogsPage />} />
                <Route path="admin/settings" element={<AdminSettingsPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </QueryClientProvider>
    </ConfigContext.Provider>
  );
}

export default App;
