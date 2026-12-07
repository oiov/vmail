export type SeoLocaleSlug =
  | ""
  | "ja"
  | "pt"
  | "fr"
  | "es"
  | "de"
  | "ko"
  | "zh"
  | "zh-tw"
  | "it"
  | "tr"
  | "ru"
  | "hi";

export type SeoFaqItem = {
  question: string;
  answer: string;
};

export type SeoHighlightItem = {
  title: string;
  description: string;
  href?: string;
};

export type SeoLocaleConfig = {
  slug: SeoLocaleSlug;
  path: string;
  i18nCode: string;
  htmlLang: string;
  hreflang: string;
  nativeName: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  highlights: SeoHighlightItem[];
  stepsTitle: string;
  steps: string[];
  faqTitle: string;
  faqs: SeoFaqItem[];
};

export type FeatureLandingSlug =
  | "temporary-email-with-password"
  | "cloudflare-temp-email"
  | "send-temporary-email"
  | "email-testing-for-qa"
  | "custom-domain-temp-email";

export type FeatureLandingConfig = {
  slug: FeatureLandingSlug;
  path: `/${FeatureLandingSlug}`;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  lead: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  highlights: SeoHighlightItem[];
  stepsTitle: string;
  steps: string[];
  comparisonTitle: string;
  comparisonRows: Array<{
    capability: string;
    vmail: string;
    typical: string;
  }>;
  codeBlock?: {
    title: string;
    language: string;
    code: string;
  };
  faqs: SeoFaqItem[];
};

export type PublicPageMeta = {
  kind: "home" | "feature" | "api-docs" | "static" | "private" | "not-found";
  path: string;
  canonicalPath: string;
  title: string;
  description: string;
  htmlLang: string;
  i18nCode: string;
  robots: "index, follow" | "noindex, nofollow";
  h1: string;
  summary: string;
  includeHreflang: boolean;
  faqs?: SeoFaqItem[];
  locale?: SeoLocaleConfig;
  feature?: FeatureLandingConfig;
};

export const SEO_LOCALES: readonly SeoLocaleConfig[] = [
  {
    slug: "",
    path: "/",
    i18nCode: "en",
    htmlLang: "en",
    hreflang: "en",
    nativeName: "English",
    title: "Vmail — Free Temporary Email with Password, Send & REST API",
    description:
      "Free temporary email in one click: 24h inbox with password recovery, send & receive support, and open REST API on Cloudflare Workers.",
    h1: "Virtual Temporary Email",
    summary:
      "Vmail is a privacy-first, open-source temporary email service running 100% on Cloudflare Workers and D1. Generate a disposable address instantly, recover it for 24 hours with a signed password, send replies, or automate email testing with the free REST API.",
    highlights: [
      {
        title: "24-Hour Recovery Password",
        description:
          "Save your signed mailbox token to reopen the same temporary inbox across devices or reset its 24-hour timer.",
        href: "/temporary-email-with-password",
      },
      {
        title: "Send & Receive Temporary Email",
        description:
          "Receive verification codes in real time and send outbound messages with Reply-To routed back to your inbox.",
        href: "/send-temporary-email",
      },
      {
        title: "Open-Source Cloudflare Workers",
        description:
          "100% serverless on Cloudflare Email Routing, Workers, and D1. Audit the code or self-host on your own domain.",
        href: "/cloudflare-temp-email",
      },
      {
        title: "Free REST API for QA & Automation",
        description:
          "Create mailboxes and read verification emails programmatically in Playwright, Cypress, CI, and scripts.",
        href: "/api-docs",
      },
    ],
    stepsTitle: "How to use Vmail temporary email",
    steps: [
      "Choose an available domain and click Create temporary email to generate a fresh disposable address.",
      "Copy the address to receive verification codes, sign-up links, or test messages in real time.",
      "Save the generated recovery password if you need to return to the same inbox within 24 hours.",
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        question: "How long does a Vmail temporary email last?",
        answer:
          "Each temporary mailbox stays active for 24 hours by default, and you can reset the 24-hour validity window before it expires. Expired messages are automatically deleted.",
      },
      {
        question: "Can I recover my temporary email with a password?",
        answer:
          "Yes. Once your mailbox receives a message, Vmail lets you view and save a signed recovery password (token) so you can reopen the same inbox later.",
      },
      {
        question: "Can Vmail send emails as well as receive them?",
        answer:
          "Yes. Signed-in users can send emails directly from an active temporary mailbox with Reply-To pointing back to that disposable address, subject to daily anti-abuse quotas.",
      },
      {
        question: "Does Vmail provide a free temp mail API?",
        answer:
          "Yes. Vmail offers a RESTful v1 API for creating mailboxes, listing messages with cursor pagination, reading full message bodies, and deleting messages.",
      },
    ],
  },
  {
    slug: "ja",
    path: "/ja",
    i18nCode: "ja",
    htmlLang: "ja",
    hreflang: "ja",
    nativeName: "日本語",
    title: "Vmail — 無料の捨てメアド・一時メール（パスワード復元・送信・API対応）",
    description:
      "登録不要ですぐ使える無料の捨てメアド・一時メールサービス。24時間有効な使い捨てアドレスをワンクリック作成。パスワード復元、メール送信、Cloudflare Workersベースの無料REST APIに対応。",
    h1: "無料の捨てメアド・一時メール",
    summary:
      "VmailはCloudflare Workers上で動作するオープンソースの使い捨てメール（捨てメアド）サービスです。個人情報を入力せずに一時メールアドレスを即座に作成し、認証コード受信やパスワードによる24時間復元、API連携まで利用できます。",
    highlights: [
      {
        title: "パスワードで24時間復元",
        description:
          "署名付きパスワードを保存すれば、同じ捨てメアドを別ブラウザや別端末から再オープンできます。",
        href: "/temporary-email-with-password",
      },
      {
        title: "受信だけでなく送信にも対応",
        description:
          "認証メールの即時受信に加え、ログインユーザーは一時アドレスから返信付きメール送信も可能です。",
        href: "/send-temporary-email",
      },
      {
        title: "Cloudflare上で高速・オープンソース",
        description:
          "Cloudflare Email RoutingとWorkersで稼働。ソースコード公開済みで独自ドメインでのセルフホストも可能です。",
        href: "/cloudflare-temp-email",
      },
      {
        title: "テスト自動化向けREST API",
        description:
          "PlaywrightやCIパイプラインから使い捨てメールを作成・取得できる無料APIを提供しています。",
        href: "/api-docs",
      },
    ],
    stepsTitle: "捨てメアドの使い方",
    steps: [
      "ドメインを選択し「一時メールを作成」をクリックして、新しい捨てメアドを即時発行します。",
      "メールアドレスをコピーして、会員登録や認証コードの受信に利用します。",
      "あとで同じ受信箱を開きたい場合は、表示されるパスワードを保存してください（24時間有効）。",
    ],
    faqTitle: "よくある質問",
    faqs: [
      {
        question: "Vmailの捨てメアドはどれくらい使えますか？",
        answer:
          "作成した一時メールは24時間有効で、期限前にリセットすればさらに24時間延長できます。期限切れのメールは自動削除されます。",
      },
      {
        question: "同じ捨てメアドをあとから再開できますか？",
        answer:
          "はい。メールを1通以上受信すると表示される復元用パスワードを保存しておけば、24時間以内なら再度ログインして同じ受信箱を開けます。",
      },
      {
        question: "登録や個人情報は必要ですか？",
        answer:
          "受信だけならアカウント登録や個人情報は一切不要です。APIキー発行やメール送信時のみ無料アカウントでログインします。",
      },
    ],
  },
  {
    slug: "pt",
    path: "/pt",
    i18nCode: "pt",
    htmlLang: "pt-BR",
    hreflang: "pt",
    nativeName: "Português",
    title: "Vmail — Email Temporário Grátis com Senha, Envio e API REST",
    description:
      "Crie um email temporário grátis sem cadastro: caixa de 24h com recuperação por senha, envio de emails e API REST no Cloudflare.",
    h1: "Email Temporário Virtual Grátis",
    summary:
      "O Vmail é um serviço gratuito e open-source de email temporário rodando 100% no Cloudflare Workers. Gere um endereço descartável na hora, proteja sua privacidade contra spam, recupere a caixa por 24 horas com senha ou automatize testes via API REST.",
    highlights: [
      {
        title: "Recuperação com Senha (24h)",
        description:
          "Salve sua senha assinada para reabrir o mesmo email temporário em outro dispositivo ou renovar o prazo.",
        href: "/temporary-email-with-password",
      },
      {
        title: "Receber e Enviar Emails",
        description:
          "Receba códigos de verificação em tempo real e envie mensagens com Reply-To para sua caixa descartável.",
        href: "/send-temporary-email",
      },
      {
        title: "Open Source no Cloudflare",
        description:
          "Infraestrutura serverless no Cloudflare Workers e D1, com opção de hospedagem própria no seu domínio.",
        href: "/cloudflare-temp-email",
      },
      {
        title: "API REST Gratuita",
        description:
          "Integre caixas temporárias em testes automatizados, QA e scripts com a API v1.",
        href: "/api-docs",
      },
    ],
    stepsTitle: "Como usar o email temporário",
    steps: [
      "Escolha um domínio disponível e clique em Criar email temporário para gerar seu endereço na hora.",
      "Copie o endereço e use em cadastros, códigos OTP ou testes sem expor seu email pessoal.",
      "Salve a senha de recuperação se precisar acessar a mesma caixa novamente em até 24 horas.",
    ],
    faqTitle: "Perguntas frequentes",
    faqs: [
      {
        question: "Quanto tempo dura um email temporário no Vmail?",
        answer:
          "Cada caixa permanece ativa por 24 horas e pode ter o prazo renovado antes de expirar. Mensagens expiradas são excluídas automaticamente.",
      },
      {
        question: "Posso recuperar meu email temporário depois?",
        answer:
          "Sim. Depois de receber uma mensagem, copie a senha de recuperação para reabrir o mesmo endereço em até 24 horas.",
      },
      {
        question: "O Vmail é gratuito e seguro?",
        answer:
          "Sim. O serviço é gratuito, open-source e não exige dados pessoais para criar e receber emails temporários.",
      },
    ],
  },
  {
    slug: "fr",
    path: "/fr",
    i18nCode: "fr",
    htmlLang: "fr",
    hreflang: "fr",
    nativeName: "Français",
    title: "Vmail — Email Temporaire Gratuit (Mot de Passe & API)",
    description:
      "Créez une adresse mail temporaire gratuite sans inscription : boîte jetable 24h avec mot de passe, envoi d'emails et API REST.",
    h1: "Email Temporaire Gratuit et Sécurisé",
    summary:
      "Vmail est un service d'adresse mail temporaire open-source hébergé à 100 % sur Cloudflare Workers. Protégez votre boîte personnelle contre le spam, récupérez votre boîte jetable pendant 24 heures par mot de passe et utilisez notre API REST gratuite.",
    highlights: [
      {
        title: "Récupération par Mot de Passe (24h)",
        description:
          "Conservez votre jeton signé pour rouvrir la même adresse mail temporaire ou réinitialiser sa durée de 24 heures.",
        href: "/temporary-email-with-password",
      },
      {
        title: "Réception et Envoi d'Emails",
        description:
          "Recevez vos codes de confirmation instantanément et envoyez des messages avec réponse directe dans votre boîte.",
        href: "/send-temporary-email",
      },
      {
        title: "Open Source sur Cloudflare",
        description:
          "Exécution rapide sur Cloudflare Workers et D1, déployable sur votre propre nom de domaine.",
        href: "/cloudflare-temp-email",
      },
      {
        title: "API REST Ouverte",
        description:
          "Automatisez la création de boîtes et la lecture des messages pour vos tests QA et CI.",
        href: "/api-docs",
      },
    ],
    stepsTitle: "Comment créer une adresse mail temporaire",
    steps: [
      "Sélectionnez un domaine et cliquez sur Créer un e-mail temporaire pour obtenir une adresse instantanément.",
      "Copiez l'adresse et recevez vos codes de vérification ou liens d'inscription en direct.",
      "Enregistrez le mot de passe de récupération pour retrouver votre boîte pendant 24 heures.",
    ],
    faqTitle: "Questions fréquentes",
    faqs: [
      {
        question: "Combien de temps reste active une adresse mail temporaire ?",
        answer:
          "Votre boîte jetable reste active pendant 24 heures et vous pouvez réinitialiser le compteur avant expiration.",
      },
      {
        question: "Puis-je récupérer mon email temporaire sur un autre appareil ?",
        answer:
          "Oui, grâce au mot de passe signé affiché dès la première réception, vous pouvez rouvrir la même boîte pendant 24 heures.",
      },
      {
        question: "Faut-il créer un compte pour utiliser Vmail ?",
        answer:
          "Non. Aucune inscription n'est requise pour générer une adresse et recevoir des emails.",
      },
    ],
  },
  {
    slug: "es",
    path: "/es",
    i18nCode: "es",
    htmlLang: "es",
    hreflang: "es",
    nativeName: "Español",
    title: "Vmail — Correo Temporal Gratis con Contraseña y API",
    description:
      "Crea un correo temporal gratis sin registro: bandeja de 24 horas con recuperación por contraseña, envío de emails y API REST.",
    h1: "Correo Temporal Virtual Gratis",
    summary:
      "Vmail es un servicio gratuito y de código abierto de correo temporal ejecutado al 100 % en Cloudflare Workers. Genera una dirección desechable al instante, protege tu privacidad, recupera tu bandeja durante 24 horas con contraseña o automatiza pruebas con la API REST.",
    highlights: [
      {
        title: "Recuperación con Contraseña (24h)",
        description:
          "Guarda tu contraseña firmada para volver a abrir el mismo correo temporal en cualquier dispositivo o reiniciar el plazo.",
        href: "/temporary-email-with-password",
      },
      {
        title: "Recibir y Enviar Correos",
        description:
          "Recibe códigos de verificación en segundos y envía correos con Reply-To hacia tu bandeja temporal.",
        href: "/send-temporary-email",
      },
      {
        title: "Código Abierto en Cloudflare",
        description:
          "Arquitectura serverless sobre Cloudflare Workers y D1, lista para autoalojar en tu propio dominio.",
        href: "/cloudflare-temp-email",
      },
      {
        title: "API REST Gratuita",
        description:
          "Crea bandejas y lee correos automáticamente desde Playwright, Cypress o pipelines de CI.",
        href: "/api-docs",
      },
    ],
    stepsTitle: "Cómo usar el correo temporal de Vmail",
    steps: [
      "Elige un dominio y haz clic en Crear correo temporal para generar una dirección desechable.",
      "Copia la dirección y úsala para recibir códigos de verificación o probar registros sin spam.",
      "Guarda la contraseña de recuperación si necesitas volver a entrar en la misma bandeja durante 24 horas.",
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        question: "¿Cuánto tiempo dura un correo temporal en Vmail?",
        answer:
          "Cada bandeja dura 24 horas por defecto y puedes reiniciar la validez antes de que expire. Los correos vencidos se eliminan automáticamente.",
      },
      {
        question: "¿Puedo recuperar mi correo temporal con contraseña?",
        answer:
          "Sí. Tras recibir un mensaje, Vmail te permite guardar una contraseña firmada para reabrir la misma bandeja durante 24 horas.",
      },
      {
        question: "¿Vmail ofrece API para correo temporal?",
        answer:
          "Sí. Puedes generar hasta 3 API keys gratuitas para crear bandejas y consultar mensajes mediante nuestra API REST v1.",
      },
    ],
  },
  {
    slug: "de",
    path: "/de",
    i18nCode: "de",
    htmlLang: "de",
    hreflang: "de",
    nativeName: "Deutsch",
    title: "Vmail — Kostenlose Temporäre E-Mail mit Passwort & API",
    description:
      "Kostenlose Wegwerf-E-Mail ohne Registrierung: 24h Postfach mit Passwort-Wiederherstellung, Versand und Open-Source REST API.",
    h1: "Kostenlose Temporäre E-Mail",
    summary:
      "Vmail ist ein Open-Source-Dienst für temporäre E-Mail-Adressen auf Cloudflare Workers. Schütze deine Privatsphäre vor Spam, stelle dein Wegwerf-Postfach 24 Stunden lang per Passwort wieder her oder automatisiere E-Mail-Tests über die REST API.",
    highlights: [
      {
        title: "24h Passwort-Wiederherstellung",
        description:
          "Speichere dein signiertes Passwort, um dasselbe temporäre Postfach jederzeit wieder zu öffnen.",
        href: "/temporary-email-with-password",
      },
      {
        title: "E-Mails empfangen & senden",
        description:
          "Empfange Bestätigungscodes in Echtzeit und sende Nachrichten direkt aus dem temporären Postfach.",
        href: "/send-temporary-email",
      },
      {
        title: "Open Source auf Cloudflare",
        description:
          "Läuft vollständig serverlos auf Cloudflare Workers und D1 – auch selbst hostbar.",
        href: "/cloudflare-temp-email",
      },
      {
        title: "Kostenlose REST API",
        description:
          "Erstelle Postfächer und lese Nachrichten programmatisch für QA und CI-Pipelines.",
        href: "/api-docs",
      },
    ],
    stepsTitle: "So funktioniert die temporäre E-Mail",
    steps: [
      "Wähle eine Domain aus und klicke auf Temporäre E-Mail erstellen.",
      "Kopiere die Adresse für Verifizierungscodes oder Test-Registrierungen.",
      "Speichere das Passwort, um das Postfach innerhalb von 24 Stunden erneut zu öffnen.",
    ],
    faqTitle: "Häufig gestellte Fragen",
    faqs: [
      {
        question: "Wie lange ist eine temporäre E-Mail bei Vmail gültig?",
        answer:
          "Jedes Postfach ist 24 Stunden aktiv und kann vor Ablauf zurückgesetzt werden. Abgelaufene E-Mails werden automatisch gelöscht.",
      },
      {
        question: "Kann ich mein Wegwerf-Postfach wiederherstellen?",
        answer:
          "Ja. Mit dem signierten Wiederherstellungs-Passwort lässt sich dasselbe Postfach 24 Stunden lang wieder öffnen.",
      },
    ],
  },
  {
    slug: "ko",
    path: "/ko",
    i18nCode: "ko",
    htmlLang: "ko",
    hreflang: "ko",
    nativeName: "한국어",
    title: "Vmail — 무료 임시 이메일 (비밀번호 복구·발신·REST API 지원)",
    description:
      "가입 없이 1초 만에 무료 임시 이메일을 생성하세요. 24시간 유지되는 일회용 메일함, 비밀번호 복구, 메일 발신 및 Cloudflare Workers 기반 오픈소스 REST API를 제공합니다.",
    h1: "무료 가상 임시 이메일",
    summary:
      "Vmail은 Cloudflare Workers에서 실행되는 오픈소스 임시 이메일 서비스입니다. 개인정보 없이 일회용 주소를 생성하고 인증 메일을 실시간 수신하며, 비밀번호 복구와 무료 REST API를 활용할 수 있습니다.",
    highlights: [
      {
        title: "24시간 비밀번호 복구",
        description:
          "서명된 복구 비밀번호를 저장해 같은 임시 메일함을 다른 기기에서도 다시 열 수 있습니다.",
        href: "/temporary-email-with-password",
      },
      {
        title: "임시 메일 수신 및 발신",
        description:
          "실시간 인증 코드 수신은 물론 Reply-To가 연결된 메일 발신도 지원합니다.",
        href: "/send-temporary-email",
      },
      {
        title: "Cloudflare 오픈소스",
        description:
          "Cloudflare Workers와 D1으로 빠르고 안정적으로 동작하며 자체 도메인 호스팅도 가능합니다.",
        href: "/cloudflare-temp-email",
      },
      {
        title: "자동화용 무료 REST API",
        description:
          "QA 테스트와 CI 파이프라인에서 임시 메일을 생성하고 조회할 수 있습니다.",
        href: "/api-docs",
      },
    ],
    stepsTitle: "임시 이메일 사용 방법",
    steps: [
      "도메인을 선택하고 임시 이메일 생성 버튼을 눌러 일회용 주소를 발급받습니다.",
      "주소를 복사해 회원가입 인증 코드나 테스트 메일을 실시간으로 수신합니다.",
      "24시간 내 다시 접속해야 한다면 복구 비밀번호를 저장해 두세요.",
    ],
    faqTitle: "자주 묻는 질문",
    faqs: [
      {
        question: "임시 이메일은 얼마나 유지되나요?",
        answer:
          "기본 24시간 동안 유지되며 만료 전 유효기간을 초기화해 연장할 수 있습니다. 만료된 메일은 자동 삭제됩니다.",
      },
      {
        question: "비밀번호로 메일함을 복구할 수 있나요?",
        answer:
          "네. 메일을 수신한 뒤 발급되는 서명된 비밀번호로 24시간 동안 같은 메일함에 다시 로그인할 수 있습니다.",
      },
    ],
  },
  {
    slug: "zh",
    path: "/zh",
    i18nCode: "zh",
    htmlLang: "zh-CN",
    hreflang: "zh-Hans",
    nativeName: "简体中文",
    title: "Vmail — 免费临时邮箱（支持24小时密码恢复、发信与开源 REST API）",
    description:
      "一键免费创建临时邮箱，无需注册。支持 24 小时签名密码找回、收发邮件、多域名切换与开放 REST API，100% 运行于 Cloudflare Workers 的开源一次性邮箱。",
    h1: "免费虚拟临时邮箱",
    summary:
      "Vmail 是 100% 运行在 Cloudflare Workers 与 D1 上的开源临时邮箱服务。无需泄露真实邮箱即可即时生成一次性地址，支持 24 小时密码恢复、发信回复及面向开发者和自动化测试的免费 REST API。",
    highlights: [
      {
        title: "24 小时签名密码恢复",
        description:
          "保存邮箱恢复密码，随时跨设备重新进入同一个临时收件箱，或一键重置 24 小时有效期。",
        href: "/temporary-email-with-password",
      },
      {
        title: "支持收件与发信",
        description:
          "实时接收验证码与注册邮件，登录后还可直接以临时邮箱为 Reply-To 发送邮件。",
        href: "/send-temporary-email",
      },
      {
        title: "开源 Cloudflare Workers 架构",
        description:
          "基于 Cloudflare Email Routing + D1，免费部署到自己的域名，代码完全开源透明。",
        href: "/cloudflare-temp-email",
      },
      {
        title: "免费开放 REST API",
        description:
          "提供标准 v1 接口，轻松接入 Playwright、自动化测试脚本与 CI 流程。",
        href: "/api-docs",
      },
    ],
    stepsTitle: "如何使用临时邮箱",
    steps: [
      "选择可用后缀域名，点击“创建临时邮箱”即可立即获得一次性地址。",
      "复制地址用于接收验证码、测试注册或保护隐私，收件箱自动刷新。",
      "如需稍后继续查看邮件，收到邮件后保存恢复密码即可在 24 小时内重新登录。",
    ],
    faqTitle: "常见问题",
    faqs: [
      {
        question: "Vmail 临时邮箱的有效期是多久？",
        answer:
          "默认有效期为 24 小时，过期前可一键重置 24 小时有效期；过期邮件将由定时任务自动清理。",
      },
      {
        question: "关闭网页后如何找回之前的临时邮箱？",
        answer:
          "收到至少一封邮件后可查看并保存签名恢复密码，在 24 小时有效期内点击“已有密码？登录”即可恢复原收件箱。",
      },
      {
        question: "可以使用 API 自动创建临时邮箱和读取验证码吗？",
        answer:
          "可以。登录后可免费创建最多 3 个 API Key，调用 /api/v1 接口完成建箱、查信与删信。",
      },
    ],
  },
  {
    slug: "zh-tw",
    path: "/zh-tw",
    i18nCode: "zh-TW",
    htmlLang: "zh-Hant",
    hreflang: "zh-Hant",
    nativeName: "繁體中文",
    title: "Vmail — 免費臨時信箱・拋棄式電子郵件（支援密碼恢復、寄信與 API）",
    description:
      "免註冊一鍵建立免費臨時信箱。支援 24 小時簽章密碼恢復、收發信件、多網域切換與免費 REST API，完全運行於 Cloudflare Workers 的開源一次性信箱。",
    h1: "免費虛擬臨時信箱",
    summary:
      "Vmail 是完全運行在 Cloudflare Workers 與 D1 的開源臨時信箱服務。無須提供個人資料即可立即建立拋棄式電子郵件，支援 24 小時密碼恢復、寄信與開發者 REST API。",
    highlights: [
      {
        title: "24 小時密碼恢復",
        description:
          "保存簽章密碼即可在 24 小時內重新開啟同一個臨時信箱，或重置有效期限。",
        href: "/temporary-email-with-password",
      },
      {
        title: "支援收信與寄信",
        description:
          "即時接收驗證碼與通知信，登入帳號後亦可從臨時信箱寄出郵件並接收回覆。",
        href: "/send-temporary-email",
      },
      {
        title: "開源 Cloudflare Workers 部署",
        description:
          "採用 Cloudflare Email Routing 與 D1，免費自架到自己的網域。",
        href: "/cloudflare-temp-email",
      },
      {
        title: "免費 REST API",
        description:
          "輕鬆整合至自動化測試、Playwright 與 CI 流程。",
        href: "/api-docs",
      },
    ],
    stepsTitle: "如何使用臨時信箱",
    steps: [
      "選擇網域並點擊建立臨時信箱，立即取得拋棄式電子郵件地址。",
      "複製地址接收驗證碼或註冊信件，避免真實信箱收到垃圾郵件。",
      "若需再次使用同一個信箱，請保存系統產生的恢復密碼（有效 24 小時）。",
    ],
    faqTitle: "常見問題",
    faqs: [
      {
        question: "臨時信箱可以使用多久？",
        answer:
          "預設可使用 24 小時，到期前可手動重置有效期；過期郵件會自動刪除以保護隱私。",
      },
      {
        question: "可以重新登入同一個臨時信箱嗎？",
        answer:
          "可以。收到信件後保存恢復密碼，在 24 小時內都能重新登入查看信件。",
      },
    ],
  },
  {
    slug: "it",
    path: "/it",
    i18nCode: "it",
    htmlLang: "it",
    hreflang: "it",
    nativeName: "Italiano",
    title: "Vmail — Email Temporanea Gratis con Password e API",
    description:
      "Crea un'email temporanea gratis senza registrazione: casella usa e getta 24h con recupero password, invio email e API REST.",
    h1: "Email Temporanea Virtuale Gratis",
    summary:
      "Vmail è un servizio open-source di email temporanea basato su Cloudflare Workers. Genera un indirizzo usa e getta in un clic, recupera la casella per 24 ore con password e automatizza i test via API REST.",
    highlights: [
      {
        title: "Recupero con Password (24h)",
        description:
          "Salva la password firmata per riaprire la stessa casella temporanea o rinnovarne la durata.",
        href: "/temporary-email-with-password",
      },
      {
        title: "Ricevi e Invia Email",
        description:
          "Ricevi codici OTP in tempo reale e invia messaggi con Reply-To collegato alla tua casella.",
        href: "/send-temporary-email",
      },
      {
        title: "Open Source su Cloudflare",
        description:
          "Serverless su Cloudflare Workers e D1, pronto per il self-hosting sul tuo dominio.",
        href: "/cloudflare-temp-email",
      },
      {
        title: "API REST Gratuita",
        description:
          "Crea caselle e leggi messaggi via API per QA e automazione.",
        href: "/api-docs",
      },
    ],
    stepsTitle: "Come usare l'email temporanea",
    steps: [
      "Scegli un dominio e clicca su Crea email temporanea.",
      "Copia l'indirizzo per ricevere codici di verifica senza spam.",
      "Salva la password di recupero se vuoi riaprire la casella entro 24 ore.",
    ],
    faqTitle: "Domande frequenti",
    faqs: [
      {
        question: "Quanto dura un'email temporanea su Vmail?",
        answer:
          "Ogni casella resta attiva 24 ore ed è possibile reimpostare la scadenza prima del termine.",
      },
    ],
  },
  {
    slug: "tr",
    path: "/tr",
    i18nCode: "tr",
    htmlLang: "tr",
    hreflang: "tr",
    nativeName: "Türkçe",
    title: "Vmail — Ücretsiz Geçici E-posta (Şifre, Gönderim, API)",
    description:
      "Kayıt olmadan ücretsiz geçici e-posta oluşturun: 24 saatlik gelen kutusu, şifreyle kurtarma, e-posta gönderimi ve REST API.",
    h1: "Ücretsiz Geçici E-posta",
    summary:
      "Vmail, Cloudflare Workers üzerinde çalışan açık kaynaklı ve ücretsiz bir geçici e-posta servisidir. Anında tek kullanımlık adres oluşturun, 24 saat boyunca şifreyle geri dönün veya REST API ile testleri otomatikleştirin.",
    highlights: [
      {
        title: "24 Saat Şifreyle Kurtarma",
        description:
          "İmzalı şifrenizi kaydederek aynı geçici gelen kutusunu farklı cihazlardan yeniden açın.",
        href: "/temporary-email-with-password",
      },
      {
        title: "E-posta Alma ve Gönderme",
        description:
          "Doğrulama kodlarını anında alın ve Reply-To destekli geçici e-posta gönderin.",
        href: "/send-temporary-email",
      },
      {
        title: "Cloudflare Üzerinde Açık Kaynak",
        description:
          "Cloudflare Workers ve D1 altyapısıyla hızlı, güvenli ve kendi alan adınızda barındırılabilir.",
        href: "/cloudflare-temp-email",
      },
      {
        title: "Ücretsiz REST API",
        description:
          "QA testleri ve otomasyonlar için programatik gelen kutusu erişimi.",
        href: "/api-docs",
      },
    ],
    stepsTitle: "Geçici e-posta nasıl kullanılır?",
    steps: [
      "Bir alan adı seçin ve Geçici e-posta oluştur düğmesine tıklayın.",
      "Adresi kopyalayıp doğrulama kodlarını anında gelen kutunuzda görün.",
      "Aynı kutuya 24 saat içinde dönmek için kurtarma şifrenizi kaydedin.",
    ],
    faqTitle: "Sıkça sorulan sorular",
    faqs: [
      {
        question: "Geçici e-posta ne kadar süre aktif kalır?",
        answer:
          "Her gelen kutusu varsayılan olarak 24 saat aktiftir ve süresi dolmadan sıfırlanabilir.",
      },
    ],
  },
  {
    slug: "ru",
    path: "/ru",
    i18nCode: "ru",
    htmlLang: "ru",
    hreflang: "ru",
    nativeName: "Русский",
    title: "Vmail — Бесплатная Временная Почта с Паролем и API",
    description:
      "Создайте временную почту без регистрации: ящик на 24 часа с восстановлением по паролю, отправкой писем и открытым REST API.",
    h1: "Бесплатная Временная Почта",
    summary:
      "Vmail — сервис временной электронной почты с открытым исходным кодом на Cloudflare Workers. Создавайте одноразовые адреса мгновенно, восстанавливайте ящик по паролю в течение 24 часов и используйте бесплатный REST API.",
    highlights: [
      {
        title: "Восстановление по паролю (24ч)",
        description:
          "Сохраните подписанный пароль, чтобы снова открыть тот же временный ящик или продлить срок.",
        href: "/temporary-email-with-password",
      },
      {
        title: "Прием и отправка писем",
        description:
          "Мгновенно получайте коды подтверждения и отправляйте письма с Reply-To на ваш ящик.",
        href: "/send-temporary-email",
      },
      {
        title: "Open Source на Cloudflare",
        description:
          "Работает на Cloudflare Workers и D1, легко разворачивается на собственном домене.",
        href: "/cloudflare-temp-email",
      },
      {
        title: "Бесплатный REST API",
        description:
          "Создавайте ящики и читайте письма из автотестов и CI-пайплайнов.",
        href: "/api-docs",
      },
    ],
    stepsTitle: "Как использовать временную почту",
    steps: [
      "Выберите домен и нажмите «Создать временную почту» для мгновенного получения адреса.",
      "Скопируйте адрес для получения кодов подтверждения без спама.",
      "Сохраните пароль восстановления, чтобы вернуться в ящик в течение 24 часов.",
    ],
    faqTitle: "Частые вопросы",
    faqs: [
      {
        question: "Сколько действует временный почтовый ящик?",
        answer:
          "По умолчанию 24 часа с возможностью сбросить таймер до истечения. Просроченные письма удаляются автоматически.",
      },
    ],
  },
  {
    slug: "hi",
    path: "/hi",
    i18nCode: "hi",
    htmlLang: "hi",
    hreflang: "hi",
    nativeName: "हिन्दी",
    title: "Vmail — फ्री टेम्परेरी ईमेल (पासवर्ड रिकवरी और API)",
    description:
      "बिना साइन-अप फ्री टेम्परेरी ईमेल बनाएं: 24 घंटे का इनबॉक्स, पासवर्ड रिकवरी, ईमेल भेजने की सुविधा और Cloudflare पर REST API।",
    h1: "फ्री वर्चुअल टेम्परेरी ईमेल",
    summary:
      "Vmail एक ओपन-सोर्स टेम्परेरी ईमेल सेवा है जो पूरी तरह Cloudflare Workers पर चलती है। तुरंत डिस्पोजेबल ईमेल बनाएं, स्पैम से बचें, पासवर्ड से 24 घंटे तक इनबॉक्स रिकवर करें या REST API से ऑटोमेशन करें।",
    highlights: [
      {
        title: "24 घंटे पासवर्ड रिकवरी",
        description:
          "अपना साइन्ड पासवर्ड सेव करें और 24 घंटे के भीतर उसी टेम्परेरी इनबॉक्स को दोबारा खोलें।",
        href: "/temporary-email-with-password",
      },
      {
        title: "ईमेल प्राप्त करें और भेजें",
        description:
          "OTP और वेरिफिकेशन मेल तुरंत पाएं और Reply-To सपोर्ट के साथ ईमेल भेजें।",
        href: "/send-temporary-email",
      },
      {
        title: "Cloudflare पर ओपन सोर्स",
        description:
          "तेज और सुरक्षित सर्वरलेस आर्किटेक्चर, अपने डोमेन पर सेल्फ-होस्ट करने योग्य।",
        href: "/cloudflare-temp-email",
      },
      {
        title: "डेवलपर्स के लिए फ्री REST API",
        description:
          "QA टेस्टिंग और स्क्रिप्ट्स के लिए प्रोग्रामेटिक टेम्परेरी मेलबॉक्स API।",
        href: "/api-docs",
      },
    ],
    stepsTitle: "टेम्परेरी ईमेल कैसे उपयोग करें",
    steps: [
      "डोमेन चुनें और नया डिस्पोजेबल ईमेल बनाने के लिए क्लिक करें।",
      "ईमेल कॉपी करें और वेरिफिकेशन कोड या साइन-अप मेल तुरंत प्राप्त करें।",
      "यदि 24 घंटे में दोबारा लॉगिन करना हो, तो रिकवरी पासवर्ड सेव रखें।",
    ],
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
    faqs: [
      {
        question: "Vmail टेम्परेरी ईमेल कितने समय तक चलता है?",
        answer:
          "प्रत्येक मेलबॉक्स 24 घंटे तक सक्रिय रहता है और समाप्ति से पहले आप इसकी अवधि रीसेट कर सकते हैं।",
      },
    ],
  },
];

export const FEATURE_LANDINGS: readonly FeatureLandingConfig[] = [
  {
    slug: "temporary-email-with-password",
    path: "/temporary-email-with-password",
    title: "Temporary Email with Password — 24h Inbox | Vmail",
    description:
      "Reopen your temporary email across devices. Vmail issues a signed recovery password for every 24-hour disposable inbox with one-click reset.",
    h1: "Temporary Email with Password Recovery",
    eyebrow: "Recoverable Disposable Inbox",
    lead: "Most disposable email sites lock you out the moment you close a tab. Vmail gives your temporary address a cryptographically signed recovery password so you can return to the same inbox across browsers or devices for 24 hours.",
    ctaLabel: "Create a recoverable mailbox",
    ctaHref: "/",
    secondaryCtaLabel: "Explore REST API",
    secondaryCtaHref: "/api-docs",
    highlights: [
      {
        title: "Cryptographically Signed Mailbox Token",
        description:
          "Your recovery password is an HMAC-signed token bound to your mailbox address — no account or personal email required.",
      },
      {
        title: "24-Hour Rolling Validity",
        description:
          "Every mailbox stays active for 24 hours, and you can click Reset validity before expiration to extend your session.",
      },
      {
        title: "Cross-Device Inbox Access",
        description:
          "Create a mailbox on desktop, save the password, and reopen the exact same inbox on mobile or another browser.",
      },
      {
        title: "Automatic Privacy Cleanup",
        description:
          "Once a mailbox expires without renewal, stored messages are automatically purged by hourly cleanup jobs.",
      },
    ],
    stepsTitle: "How password recovery works in Vmail",
    steps: [
      "Open Vmail and click Create temporary email to generate a disposable address.",
      "Once your first message arrives, click View password in the inbox toolbar and copy your signed recovery token.",
      "Later, click Have a password? Login on any device and paste your token to restore the mailbox and read all messages.",
    ],
    comparisonTitle: "Vmail vs. ordinary one-tab temp mail",
    comparisonRows: [
      {
        capability: "Reopen inbox after closing browser",
        vmail: "Yes — via signed recovery password",
        typical: "Lost immediately or cookie-only",
      },
      {
        capability: "Retention window",
        vmail: "24 hours (resettable before expiry)",
        typical: "10 minutes to 1 hour",
      },
      {
        capability: "Personal data required",
        vmail: "None for anonymous mailboxes",
        typical: "None, or paid upgrade for persistence",
      },
      {
        capability: "API & developer access",
        vmail: "Included free (up to 3 API keys)",
        typical: "Usually paywalled or unavailable",
      },
    ],
    faqs: [
      {
        question: "When is the mailbox recovery password generated?",
        answer:
          "Your signed mailbox token is created when you generate the address, and the View password button becomes available as soon as the inbox receives its first email.",
      },
      {
        question: "Can anyone guess my temporary email password?",
        answer:
          "No. Vmail uses HMAC-signed tokens generated with a server-side secret, preventing random guessing or unauthorized inbox takeover.",
      },
      {
        question: "What happens if I lose my recovery password?",
        answer:
          "Because Vmail does not collect your personal email or identity for anonymous mailboxes, lost recovery tokens cannot be reset. Save the password if you need to return later.",
      },
    ],
  },
  {
    slug: "cloudflare-temp-email",
    path: "/cloudflare-temp-email",
    title: "Cloudflare Temp Email — Open-Source Workers & D1 | Vmail",
    description:
      "Deploy an open-source temporary email service on Cloudflare Workers, Email Routing, and D1 with multi-domain support, REST API, and web UI.",
    h1: "Open-Source Cloudflare Temp Email",
    eyebrow: "Cloudflare Workers + Email Routing + D1",
    lead: "Run a fast, zero-VPS disposable email service on your own custom domain using Cloudflare Email Routing, Workers, Durable Objects, and D1 SQLite. Use vmail.dev hosted or self-host the open-source codebase in minutes.",
    ctaLabel: "Try Vmail live",
    ctaHref: "/",
    secondaryCtaLabel: "View GitHub repository",
    secondaryCtaHref: "https://github.com/oiov/vmail",
    highlights: [
      {
        title: "100% Serverless on Cloudflare",
        description:
          "Inbound mail enters through Cloudflare Email Routing directly into the Worker email() handler — no SMTP server to patch or maintain.",
      },
      {
        title: "D1 SQLite + Durable Objects Rate Limiting",
        description:
          "Parsed MIME messages are stored in Cloudflare D1 with Drizzle ORM, while Durable Objects enforce fair per-mailbox and per-key quotas.",
      },
      {
        title: "Multi-Domain & Catch-All Ready",
        description:
          "Configure one or multiple comma-separated domains in EMAIL_DOMAIN and let users switch domains right from the UI or API.",
      },
      {
        title: "Optional Turnstile, OAuth & Outbound Sending",
        description:
          "Add Cloudflare Turnstile bot protection, GitHub/Google OAuth for API keys, and outbound email via Cloudflare Send Email or Resend.",
      },
    ],
    stepsTitle: "Deploy your own Cloudflare temp email in 4 steps",
    steps: [
      "Clone github.com/oiov/vmail and create a Cloudflare D1 database for storing mailboxes and messages.",
      "Enable Cloudflare Email Routing on your domain and set a Catch-All rule pointing to the deployed vmail Worker.",
      "Configure EMAIL_DOMAIN, MAILBOX_TOKEN_SECRET, and optional Turnstile or OAuth environment variables in .env.",
      "Run pnpm run deploy to apply D1 migrations, build the frontend assets, and publish to Cloudflare Workers.",
    ],
    comparisonTitle: "Self-hosted Vmail on Cloudflare vs. traditional mail servers",
    comparisonRows: [
      {
        capability: "Server infrastructure",
        vmail: "Zero VPS — Cloudflare Workers + D1",
        typical: "Dedicated VPS + Postfix/Dovecot",
      },
      {
        capability: "Monthly baseline cost",
        vmail: "Fits Cloudflare free tier for personal use",
        typical: "$5–$20/mo VPS + maintenance time",
      },
      {
        capability: "Multi-domain support",
        vmail: "Built-in via EMAIL_DOMAIN list",
        typical: "Manual virtual host & DNS wiring",
      },
      {
        capability: "Programmatic REST API",
        vmail: "Built-in /api/v1 with API keys",
        typical: "Requires custom backend",
      },
    ],
    codeBlock: {
      title: "Quick self-host commands",
      language: "bash",
      code: `git clone https://github.com/oiov/vmail.git
cd vmail
pnpm install
cp .env.example .env
# Set D1_DATABASE_NAME, D1_DATABASE_ID, EMAIL_DOMAIN, MAILBOX_TOKEN_SECRET
pnpm run setup:check
pnpm run deploy`,
    },
    faqs: [
      {
        question: "Does Vmail require a paid Cloudflare plan?",
        answer:
          "No. Vmail is designed to run on Cloudflare Email Routing, Workers, and D1, which all have generous free tiers for personal and small-team deployments.",
      },
      {
        question: "How are incoming MIME emails parsed?",
        answer:
          "The Worker email() handler parses raw RFC 5322 streams with postal-mime, validates size and daily quotas, and stores structured HTML and text bodies in D1.",
      },
      {
        question: "Can I protect my self-hosted instance with a site password?",
        answer:
          "Yes. Setting the PASSWORD secret enables a site-wide unlock gate so only authorized team members can access your private temporary email instance.",
      },
    ],
  },
  {
    slug: "send-temporary-email",
    path: "/send-temporary-email",
    title: "Send & Receive Temporary Email — Two-Way Inbox | Vmail",
    description:
      "Send and receive emails with a temporary address on Vmail. Reply-To routes responses back to your 24h disposable inbox with anti-abuse quotas.",
    h1: "Send and Receive Temporary Email",
    eyebrow: "Two-Way Disposable Messaging",
    lead: "Need to reply to a message or initiate a conversation without exposing your real inbox? Vmail lets signed-in users send outbound emails from an active temporary mailbox while routing all replies right back to that disposable inbox.",
    ctaLabel: "Open inbox & try sending",
    ctaHref: "/",
    secondaryCtaLabel: "Read privacy policy",
    secondaryCtaHref: "/privacy",
    highlights: [
      {
        title: "Automatic Reply-To Routing",
        description:
          "Outbound messages set Reply-To to your active temporary address so recipient replies land directly in your Vmail inbox.",
      },
      {
        title: "Plain Text & HTML Compose",
        description:
          "Write clean plain-text or formatted HTML messages right inside the workspace with optional sender display name.",
      },
      {
        title: "Transparent Daily Quotas & Audit Log",
        description:
          "Signed-in accounts receive daily sending quotas with per-minute rate limits and an outbound history view in the dashboard.",
      },
      {
        title: "Anti-Abuse Protected Delivery",
        description:
          "Account authentication and strict daily limits keep domain reputation healthy so legitimate messages actually arrive.",
      },
    ],
    stepsTitle: "How to send a temporary email with Vmail",
    steps: [
      "Create a temporary email address on the Vmail homepage.",
      "Click Send email in the inbox toolbar and sign in with GitHub or Google to unlock your daily sending quota.",
      "Enter the recipient address, subject, and message body — any replies will arrive in your temporary inbox.",
    ],
    comparisonTitle: "Two-way temporary email vs. receive-only burners",
    comparisonRows: [
      {
        capability: "Receive verification & reply emails",
        vmail: "Real-time inbox (24h retention)",
        typical: "Receive-only",
      },
      {
        capability: "Send outbound messages",
        vmail: "Yes, with Reply-To bound to your mailbox",
        typical: "Not supported",
      },
      {
        capability: "Spam & abuse protection",
        vmail: "OAuth sign-in + daily & per-minute quotas",
        typical: "Often blocked by major mail providers",
      },
      {
        capability: "Outbound delivery history",
        vmail: "Tracked in /dashboard/outbound",
        typical: "Unavailable",
      },
    ],
    faqs: [
      {
        question: "Why does sending email require signing in?",
        answer:
          "Anonymous outbound email is heavily abused for spam, which destroys deliverability for everyone. Requiring OAuth sign-in and daily quotas keeps Vmail reliable for legitimate two-way messaging.",
      },
      {
        question: "Where do replies to my sent temporary email go?",
        answer:
          "Every outbound message includes your active temporary address in the Reply-To header, so replies arrive right inside your Vmail inbox for as long as the mailbox remains active.",
      },
      {
        question: "What are the daily sending limits?",
        answer:
          "Each signed-in account has a daily sending quota (resetting at 00:00 UTC) plus per-minute rate limits. You can check your remaining quota directly inside the compose modal.",
      },
    ],
  },
  {
    slug: "email-testing-for-qa",
    path: "/email-testing-for-qa",
    title: "Temp Mail API for QA & Playwright Email Testing | Vmail",
    description:
      "Automate signup, OTP, and magic-link email tests in Playwright, Cypress, and CI with Vmail's free REST API and JSON message endpoints.",
    h1: "Automated Email Testing with Temp Mail API",
    eyebrow: "Developer & QA Automation",
    lead: "Stop sharing a single staging inbox across parallel CI runs. Use Vmail's RESTful v1 API to spin up an isolated temporary mailbox per test case, extract OTP codes or verification links in JSON, and let expired data clean itself up.",
    ctaLabel: "Read API documentation",
    ctaHref: "/api-docs",
    secondaryCtaLabel: "Create free API key",
    secondaryCtaHref: "/dashboard/keys",
    highlights: [
      {
        title: "Isolated Mailbox per Test Case",
        description:
          "Call POST /api/v1/mailboxes with optional custom localPart and expiresIn (60–86,400s) so parallel tests never collide.",
      },
      {
        title: "Structured JSON Message Bodies",
        description:
          "Fetch parsed subject, headers, plain text, and HTML via GET /api/v1/mailboxes/:id/messages/:messageId — no IMAP polling libraries needed.",
      },
      {
        title: "Free Developer Tier",
        description:
          "Sign in to create up to 3 free API keys with clear rate-limit headers and predictable daily quotas.",
      },
      {
        title: "Works with Playwright, Cypress & Python",
        description:
          "Standard HTTPS JSON endpoints with Bearer token or X-API-Key authentication work in any language or CI runner.",
      },
    ],
    stepsTitle: "End-to-end email test workflow",
    steps: [
      "Sign in and generate a free API key in /dashboard/keys (keep it in CI secrets, never in public frontend code).",
      "In your test setup, POST /api/v1/mailboxes to allocate a fresh disposable email address.",
      "Trigger your app's signup or magic-link flow, then poll GET /api/v1/mailboxes/:id/messages and read the full body to assert on the OTP or link.",
    ],
    comparisonTitle: "Vmail REST API vs. legacy IMAP / shared staging inboxes",
    comparisonRows: [
      {
        capability: "Parallel test isolation",
        vmail: "Dedicated mailbox per test run",
        typical: "Race conditions in shared inbox",
      },
      {
        capability: "Protocol & dependencies",
        vmail: "Plain HTTPS fetch / JSON",
        typical: "IMAP clients + MIME parsers",
      },
      {
        capability: "Message cleanup",
        vmail: "Auto-expires + DELETE endpoint",
        typical: "Manual inbox cleanup scripts",
      },
      {
        capability: "Self-host option for private staging",
        vmail: "Open-source Cloudflare Workers deploy",
        typical: "SaaS-only or paid enterprise plan",
      },
    ],
    codeBlock: {
      title: "Playwright / Node.js verification email helper",
      language: "typescript",
      code: `const API = "https://vmail.dev/api/v1";
const headers = {
  Authorization: \`Bearer \${process.env.VMAIL_API_KEY}\`,
  "Content-Type": "application/json",
};

// 1. Create an isolated mailbox for this test
const createRes = await fetch(\`\${API}/mailboxes\`, {
  method: "POST",
  headers,
  body: JSON.stringify({ expiresIn: 3600 }),
});
const { data: mailbox } = await createRes.json();

// 2. Use mailbox.address in your signup test, then fetch messages
const listRes = await fetch(\`\${API}/mailboxes/\${mailbox.id}/messages?limit=10\`, { headers });
const { data: messages } = await listRes.json();

// 3. Read full message body and extract 6-digit OTP
const detailRes = await fetch(
  \`\${API}/mailboxes/\${mailbox.id}/messages/\${messages[0].id}\`,
  { headers },
);
const { data: message } = await detailRes.json();
const otp = message.text?.match(/\\b\\d{6}\\b/)?.[0];`,
    },
    faqs: [
      {
        question: "What authentication headers does the Vmail API accept?",
        answer:
          "Pass your API key in either Authorization: Bearer <API_KEY> or X-API-Key: <API_KEY>. Always keep API keys on your server or CI runner.",
      },
      {
        question: "How fast should my test poll for incoming emails?",
        answer:
          "For production scripts, start with conservative polling and honor Retry-After headers on 429 responses. Each mailbox accepts up to 100 messages per day (max 256 KiB per message).",
      },
      {
        question: "Can I self-host Vmail for internal QA environments?",
        answer:
          "Yes. Because Vmail is open source on Cloudflare Workers, you can deploy a private instance on your company's staging domain with custom quotas.",
      },
    ],
  },
  {
    slug: "custom-domain-temp-email",
    path: "/custom-domain-temp-email",
    title: "Temp Mail with Custom Domain on Cloudflare | Vmail",
    description:
      "Run temporary email on your own custom domain with Vmail and Cloudflare Email Routing. Configure multiple domains, private quotas, and REST API.",
    h1: "Temp Mail with Your Own Custom Domain",
    eyebrow: "Custom Domain & Multi-Domain Support",
    lead: "Public disposable email domains are frequently blocked by signup forms or unsuitable for internal staging. With Vmail's open-source Cloudflare Workers deployment, you can attach one or many custom domains in minutes and keep full control over deliverability and access.",
    ctaLabel: "Read Cloudflare deploy guide",
    ctaHref: "/cloudflare-temp-email",
    secondaryCtaLabel: "Try hosted Vmail",
    secondaryCtaHref: "/",
    highlights: [
      {
        title: "Multiple Domains in One Config",
        description:
          "Set EMAIL_DOMAIN to a comma-separated list of Cloudflare-managed domains so both the web UI and REST API support instant domain switching.",
      },
      {
        title: "Zero Mail Server Maintenance",
        description:
          "Cloudflare Email Routing forwards catch-all addresses on your custom domain straight into the Vmail Worker email() handler.",
      },
      {
        title: "Private Team & Staging Mode",
        description:
          "Optional site password protection and OAuth-gated API keys let engineering teams keep custom-domain inboxes strictly internal.",
      },
      {
        title: "Full REST API on Your Domain",
        description:
          "Pass the domain parameter in POST /api/v1/mailboxes to allocate custom-domain addresses for automated QA and verification workflows.",
      },
    ],
    stepsTitle: "How to connect a custom domain to Vmail",
    steps: [
      "Add your domain to Cloudflare DNS and enable Cloudflare Email Routing.",
      "Deploy Vmail from the open-source GitHub repository and set EMAIL_DOMAIN to your custom domain (or comma-separated domains).",
      "Configure a Catch-All Email Routing rule on your custom domain pointing to the deployed Vmail Worker.",
      "Create mailboxes from the web interface or call POST /api/v1/mailboxes with your custom domain name.",
    ],
    comparisonTitle: "Custom-domain Vmail vs. public disposable domains",
    comparisonRows: [
      {
        capability: "Domain blocklist risk",
        vmail: "Low — uses your own dedicated domain",
        typical: "High — shared public domains get blocked",
      },
      {
        capability: "Multi-domain support",
        vmail: "Unlimited via EMAIL_DOMAIN config",
        typical: "Fixed pool or paid tier",
      },
      {
        capability: "Data ownership & privacy",
        vmail: "Stored in your own Cloudflare D1 database",
        typical: "Stored on third-party servers",
      },
      {
        capability: "Infrastructure cost",
        vmail: "Runs on Cloudflare Workers free/low-cost tier",
        typical: "Monthly SaaS subscription per domain",
      },
    ],
    codeBlock: {
      title: "Configure multiple custom domains in .env / Worker vars",
      language: "bash",
      code: `# Point Cloudflare Email Routing catch-all for each domain to the vmail Worker
EMAIL_DOMAIN="mail.yourdomain.com,qa.yourdomain.com"
BETTER_AUTH_URL="https://mail.yourdomain.com"

# Allocate a mailbox on a specific custom domain via REST API
curl -X POST "https://mail.yourdomain.com/api/v1/mailboxes" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"domain":"qa.yourdomain.com","expiresIn":3600}'`,
    },
    faqs: [
      {
        question: "Can I use a custom domain directly on hosted vmail.dev?",
        answer:
          "Hosted vmail.dev serves its built-in domains (vmail.dev and wemails.top). To use your own custom domain, self-host the open-source Vmail Worker on your Cloudflare account so you control DNS, Email Routing, and D1 storage.",
      },
      {
        question: "Does Vmail support multiple custom domains at the same time?",
        answer:
          "Yes. Provide a comma-separated list in EMAIL_DOMAIN and configure Catch-All Email Routing on each domain to forward to the same Vmail Worker.",
      },
      {
        question: "Can I restrict my custom-domain temp mail instance to my team?",
        answer:
          "Yes. Set the optional PASSWORD environment variable to gate the web UI, or require OAuth sign-in for API keys and outbound sending.",
      },
    ],
  },
];

export const STATIC_PAGES: Record<
  "/about" | "/privacy" | "/terms",
  { title: string; description: string; h1: string; summary: string }
> = {
  "/about": {
    title: "About Vmail — Open-Source Temporary Email on Cloudflare",
    description:
      "Learn about Vmail.dev, an open-source temporary email service built on Cloudflare Workers and D1 with 24-hour password recovery and REST API.",
    h1: "About Vmail.dev",
    summary:
      "Vmail.dev is a fast, privacy-first virtual temporary email service running 100% on the Cloudflare network.",
  },
  "/privacy": {
    title: "Privacy Policy — Vmail Temporary Email",
    description:
      "Read the Vmail.dev Privacy Policy covering temporary mailbox data retention, Cloudflare storage, and automatic deletion after expiration.",
    h1: "Privacy Policy",
    summary:
      "Vmail minimizes data collection and automatically deletes expired temporary emails from Cloudflare D1 storage.",
  },
  "/terms": {
    title: "Terms of Service — Vmail Temporary Email",
    description:
      "Review the Vmail.dev Terms of Service, acceptable use guidelines, and usage rules for temporary mailboxes and API access.",
    h1: "Terms of Service",
    summary:
      "Terms governing the responsible use of Vmail.dev temporary email addresses, outbound messaging, and REST API.",
  },
};

export const API_DOCS_META = {
  title: "Temp Mail API Documentation — Vmail REST API v1",
  description:
    "Official Vmail REST API v1 docs. Create disposable mailboxes, list messages with cursor pagination, read full email bodies, and automate QA tests.",
  h1: "Vmail Temp Mail REST API Documentation",
  summary:
    "Create disposable mailboxes, list incoming emails with cursor pagination, read full HTML/text bodies, and delete messages through Vmail's free REST API v1.",
  faqs: [
    {
      question: "How do I get a free Vmail API key?",
      answer:
        "Sign in with GitHub or Google and open Dashboard > API Keys. Each account can create up to 3 free API keys sharing the account daily quota.",
    },
    {
      question: "What endpoints are available in Vmail API v1?",
      answer:
        "POST /api/v1/mailboxes creates a mailbox, GET /api/v1/mailboxes/:id returns mailbox metadata, GET /api/v1/mailboxes/:id/messages lists messages, and GET/DELETE /api/v1/mailboxes/:id/messages/:messageId reads or deletes a message.",
    },
  ],
} as const;

const LOCALE_BY_PATH = new Map<string, SeoLocaleConfig>(
  SEO_LOCALES.map((locale) => [locale.path, locale]),
);

const LOCALE_BY_I18N = new Map<string, SeoLocaleConfig>(
  SEO_LOCALES.map((locale) => [locale.i18nCode.toLowerCase(), locale]),
);

const FEATURE_BY_PATH = new Map<string, FeatureLandingConfig>(
  FEATURE_LANDINGS.map((feature) => [feature.path, feature]),
);

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export function getLocaleByPath(pathname: string): SeoLocaleConfig | undefined {
  return LOCALE_BY_PATH.get(normalizePathname(pathname).toLowerCase());
}

export function getLocaleByI18nCode(code: string | undefined): SeoLocaleConfig {
  if (!code) return SEO_LOCALES[0];
  const exact = LOCALE_BY_I18N.get(code.toLowerCase());
  if (exact) return exact;
  const base = code.split("-")[0]?.toLowerCase();
  return (base ? LOCALE_BY_I18N.get(base) : undefined) ?? SEO_LOCALES[0];
}

export function getFeatureByPath(pathname: string): FeatureLandingConfig | undefined {
  return FEATURE_BY_PATH.get(normalizePathname(pathname).toLowerCase());
}

export function isPrivateAppPath(pathname: string): boolean {
  const normalized = normalizePathname(pathname).toLowerCase();
  return (
    normalized === "/dashboard" ||
    normalized.startsWith("/dashboard/") ||
    normalized === "/admin" ||
    normalized.startsWith("/admin/")
  );
}

export function resolvePublicRoute(pathname: string): PublicPageMeta {
  const normalized = normalizePathname(pathname);
  const lower = normalized.toLowerCase();

  const locale = LOCALE_BY_PATH.get(lower);
  if (locale) {
    return {
      kind: "home",
      path: locale.path,
      canonicalPath: locale.path,
      title: locale.title,
      description: locale.description,
      htmlLang: locale.htmlLang,
      i18nCode: locale.i18nCode,
      robots: "index, follow",
      h1: locale.h1,
      summary: locale.summary,
      includeHreflang: true,
      faqs: locale.faqs,
      locale,
    };
  }

  const feature = FEATURE_BY_PATH.get(lower);
  if (feature) {
    return {
      kind: "feature",
      path: feature.path,
      canonicalPath: feature.path,
      title: feature.title,
      description: feature.description,
      htmlLang: "en",
      i18nCode: "en",
      robots: "index, follow",
      h1: feature.h1,
      summary: feature.lead,
      includeHreflang: false,
      faqs: feature.faqs,
      feature,
    };
  }

  if (lower === "/api-docs") {
    return {
      kind: "api-docs",
      path: "/api-docs",
      canonicalPath: "/api-docs",
      title: API_DOCS_META.title,
      description: API_DOCS_META.description,
      htmlLang: "en",
      i18nCode: "en",
      robots: "index, follow",
      h1: API_DOCS_META.h1,
      summary: API_DOCS_META.summary,
      includeHreflang: false,
      faqs: [...API_DOCS_META.faqs],
    };
  }

  if (lower === "/about" || lower === "/privacy" || lower === "/terms") {
    const page = STATIC_PAGES[lower];
    return {
      kind: "static",
      path: lower,
      canonicalPath: lower,
      title: page.title,
      description: page.description,
      htmlLang: "en",
      i18nCode: "en",
      robots: "index, follow",
      h1: page.h1,
      summary: page.summary,
      includeHreflang: false,
    };
  }

  if (isPrivateAppPath(lower)) {
    return {
      kind: "private",
      path: normalized,
      canonicalPath: normalized,
      title: "Dashboard — Vmail",
      description: "Manage your Vmail account, API keys, and mailboxes.",
      htmlLang: "en",
      i18nCode: "en",
      robots: "noindex, nofollow",
      h1: "Vmail Dashboard",
      summary: "Manage your Vmail account, API keys, and mailboxes.",
      includeHreflang: false,
    };
  }

  return {
    kind: "not-found",
    path: normalized,
    canonicalPath: normalized,
    title: "Page Not Found — Vmail",
    description: "The requested page could not be found on Vmail.",
    htmlLang: "en",
    i18nCode: "en",
    robots: "noindex, nofollow",
    h1: "Page not found",
    summary: "The page you requested does not exist on Vmail.",
    includeHreflang: false,
  };
}

export function getCanonicalOrigin(
  betterAuthUrl: string | undefined,
  requestUrl: string,
): string {
  if (betterAuthUrl) {
    try {
      const parsed = new URL(betterAuthUrl);
      if (parsed.protocol === "https:") {
        return parsed.origin;
      }
    } catch {
      // Fall back to request origin when BETTER_AUTH_URL is unset or invalid.
    }
  }
  return new URL(requestUrl).origin;
}

export function buildHreflangLinks(
  origin: string,
): Array<{ hreflang: string; href: string }> {
  const entries = SEO_LOCALES.map((locale) => ({
    hreflang: locale.hreflang,
    href: new URL(locale.path, origin).href,
  }));
  entries.push({
    hreflang: "x-default",
    href: new URL("/", origin).href,
  });
  return entries;
}

export function buildJsonLd(page: PublicPageMeta, origin: string): object[] {
  const canonicalUrl = new URL(page.canonicalPath, origin).href;
  const orgId = `${origin}/#organization`;
  const siteId = `${origin}/#website`;
  const appId = `${origin}/#software`;

  const graph: object[] = [];

  if (page.kind === "home") {
    graph.push(
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": siteId,
        name: "Vmail",
        alternateName: "Vmail.DEV",
        url: origin,
        inLanguage: page.htmlLang,
      },
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Vmail",
        applicationCategory: "CommunicationApplication",
        operatingSystem: "Web",
        url: canonicalUrl,
        description: page.description,
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: {
          "@type": "Organization",
          "@id": orgId,
          name: "Vmail.DEV",
          url: origin,
          sameAs: ["https://github.com/oiov/vmail"],
        },
      },
    );
  } else if (page.kind === "feature" || page.kind === "api-docs") {
    graph.push(
      {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: page.h1,
        description: page.description,
        url: canonicalUrl,
        inLanguage: page.htmlLang,
        publisher: {
          "@type": "Organization",
          "@id": orgId,
          name: "Vmail.DEV",
          url: origin,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Vmail",
            item: `${origin}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.h1,
            item: canonicalUrl,
          },
        ],
      },
    );
  }

  if (page.faqs && page.faqs.length > 0) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return graph;
}

export function buildRobotsTxt(
  origin: string,
  sitePasswordEnabled = false,
): string {
  if (sitePasswordEnabled) {
    return ["User-agent: *", "Disallow: /", ""].join("\n");
  }
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /dashboard",
    "Disallow: /dashboard/",
    "Disallow: /admin",
    "Disallow: /admin/",
    "Disallow: /api/",
    "Disallow: /auth/",
    "Disallow: /config",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n");
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildSitemapXml(origin: string): string {
  const hreflangs = buildHreflangLinks(origin);
  const alternateXml = hreflangs
    .map(
      (link) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(link.hreflang)}" href="${escapeXml(link.href)}" />`,
    )
    .join("\n");

  const homeUrls = SEO_LOCALES.map((locale) => {
    const loc = new URL(locale.path, origin).href;
    const priority = locale.slug === "" ? "1.0" : "0.9";
    return [
      "  <url>",
      `    <loc>${escapeXml(loc)}</loc>`,
      alternateXml,
      "    <changefreq>weekly</changefreq>",
      `    <priority>${priority}</priority>`,
      "  </url>",
    ].join("\n");
  });

  const featureUrls = FEATURE_LANDINGS.map((feature) => {
    const loc = new URL(feature.path, origin).href;
    return [
      "  <url>",
      `    <loc>${escapeXml(loc)}</loc>`,
      "    <changefreq>weekly</changefreq>",
      "    <priority>0.85</priority>",
      "  </url>",
    ].join("\n");
  });

  const extraPaths: Array<{ path: string; priority: string; changefreq: string }> =
    [
      { path: "/api-docs", priority: "0.9", changefreq: "weekly" },
      { path: "/about", priority: "0.5", changefreq: "monthly" },
      { path: "/privacy", priority: "0.4", changefreq: "monthly" },
      { path: "/terms", priority: "0.4", changefreq: "monthly" },
    ];

  const extraUrls = extraPaths.map((item) => {
    const loc = new URL(item.path, origin).href;
    return [
      "  <url>",
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <changefreq>${item.changefreq}</changefreq>`,
      `    <priority>${item.priority}</priority>`,
      "  </url>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...homeUrls,
    ...featureUrls,
    ...extraUrls,
    "</urlset>",
    "",
  ].join("\n");
}
