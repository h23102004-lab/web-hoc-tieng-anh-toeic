import { useEffect, useRef, useState } from "react";
import { LogOut } from "lucide-react";

// Đăng nhập Google bằng Google Identity Services (OAuth 2.0 / OpenID Connect).
// Client ID không phải secret: cấu hình qua thẻ meta "google-client-id" trong
// index.html (bản GitHub Pages) hoặc window.__GOOGLE_CLIENT_ID__ khi deploy.
// Không bao giờ xin mật khẩu Google trong web; Google tự xử lý đăng nhập.
// Hồ sơ hiển thị (tên/email/avatar) lấy từ ID token Google trả về và lưu trên
// thiết bị. Gắn tiến độ theo tài khoản trên máy chủ cần backend xác thực ID
// token phía server (xem README) — chưa cấu hình thì nút báo rõ, không giả lập.

interface GoogleProfile {
  sub: string;
  name: string;
  email: string;
  picture: string;
}

const PROFILE_KEY = "google-profile";

function googleClientId(): string {
  const fromWindow = (window as unknown as { __GOOGLE_CLIENT_ID__?: string }).__GOOGLE_CLIENT_ID__;
  if (fromWindow?.trim()) return fromWindow.trim();
  const meta = document.querySelector<HTMLMetaElement>('meta[name="google-client-id"]');
  return meta?.content?.trim() ?? "";
}

function loadProfile(): GoogleProfile | null {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GoogleProfile>;
    if (!parsed.sub || !parsed.email) return null;
    return {
      sub: parsed.sub,
      name: parsed.name ?? "",
      email: parsed.email,
      picture: parsed.picture ?? "",
    };
  } catch {
    return null;
  }
}

function decodeIdToken(credential: string): GoogleProfile | null {
  try {
    const payload = credential.split(".")[1];
    if (!payload) return null;
    const json = decodeURIComponent(
      atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
        .split("")
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join(""),
    );
    const claims = JSON.parse(json) as Record<string, unknown>;
    if (typeof claims.sub !== "string" || typeof claims.email !== "string") return null;
    return {
      sub: claims.sub,
      name: typeof claims.name === "string" ? claims.name : "",
      email: claims.email,
      picture: typeof claims.picture === "string" ? claims.picture : "",
    };
  } catch {
    return null;
  }
}

interface GisId {
  initialize: (config: {
    client_id: string;
    callback: (response: { credential?: string }) => void;
    auto_select?: boolean;
  }) => void;
  renderButton: (parent: HTMLElement, options: Record<string, unknown>) => void;
  prompt: () => void;
  disableAutoSelect: () => void;
}

function gis(): GisId | null {
  const g = (window as unknown as { google?: { accounts?: { id?: GisId } } }).google;
  return g?.accounts?.id ?? null;
}

let gisLoading: Promise<boolean> | null = null;
function loadGis(): Promise<boolean> {
  if (gis()) return Promise.resolve(true);
  gisLoading ??= new Promise<boolean>((resolve) => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(Boolean(gis()));
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
  return gisLoading;
}

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

export function GoogleAccountCard({ compact = false }: { compact?: boolean }) {
  const [profile, setProfile] = useState<GoogleProfile | null>(() => loadProfile());
  const [notice, setNotice] = useState("");
  const [ready, setReady] = useState(false);
  const buttonRef = useRef<HTMLDivElement | null>(null);
  const clientId = googleClientId();
  const configured = clientId.length > 0;

  useEffect(() => {
    if (!configured || profile) return;
    let cancelled = false;
    void loadGis().then((ok) => {
      if (cancelled) return;
      const id = gis();
      if (!ok || !id) {
        setNotice("Chưa tải được trang đăng nhập của Google, kiểm tra mạng rồi thử lại nhé.");
        return;
      }
      id.initialize({
        client_id: clientId,
        auto_select: false,
        callback: (response) => {
          const next = response.credential ? decodeIdToken(response.credential) : null;
          if (!next) {
            setNotice("Google chưa trả về hồ sơ hợp lệ, thử đăng nhập lại nhé.");
            return;
          }
          try {
            window.localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
          } catch {
            /* bỏ qua: vẫn hiện trạng thái trong phiên này */
          }
          setProfile(next);
          setNotice("");
        },
      });
      if (buttonRef.current) {
        buttonRef.current.replaceChildren();
        id.renderButton(buttonRef.current, {
          theme: "outline",
          size: "large",
          shape: "pill",
          text: "signin_with",
          locale: "vi",
        });
      }
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [configured, clientId, profile]);

  const signOut = () => {
    try {
      window.localStorage.removeItem(PROFILE_KEY);
    } catch {
      /* bỏ qua */
    }
    gis()?.disableAutoSelect();
    setProfile(null);
    setReady(false);
    setNotice("");
  };

  return (
    <section
      aria-label="Tài khoản Google"
      className="paper-card cute-shadow border-[1.5px] border-[var(--border)] bg-[var(--surface)] p-4"
    >
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {profile ? (
          <>
            {profile.picture ? (
              <img
                src={profile.picture}
                alt=""
                width={44}
                height={44}
                referrerPolicy="no-referrer"
                className="h-11 w-11 shrink-0 rounded-full border border-[var(--border)] object-cover"
              />
            ) : (
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-bold text-[var(--accent-strong)]">
                {(profile.name || profile.email).charAt(0).toUpperCase()}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold leading-snug">{profile.name || "Đã đăng nhập Google"}</p>
              <p className="truncate text-sm text-[var(--dim)]">{profile.email}</p>
            </div>
            <button
              type="button"
              onClick={signOut}
              className="btn-pop-soft inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-bold hover:border-[var(--accent)]"
            >
              <LogOut size={16} aria-hidden /> Đăng xuất
            </button>
          </>
        ) : (
          <>
            <div className="min-w-0 flex-1">
              <p className="font-bold leading-snug">Tài khoản Google</p>
              {!compact && (
                <p className="mt-0.5 text-sm leading-relaxed text-[var(--dim)]">
                  Đăng nhập để giữ hồ sơ học của bạn. Web không xin mật khẩu Google.
                </p>
              )}
            </div>
            {configured ? (
              <div ref={buttonRef} aria-label="Đăng nhập với Google" className="min-h-11 shrink-0" />
            ) : (
              <button
                type="button"
                onClick={() =>
                  setNotice(
                    "Đăng nhập Google chưa được cấu hình cho bản web này: cần tạo OAuth Client ID trên Google Cloud và khai báo địa chỉ web (origin) của trang, rồi điền Client ID vào cấu hình. Chưa có bước này thì chưa đăng nhập thật được.",
                  )
                }
                className="btn-pop-soft inline-flex min-h-11 shrink-0 items-center justify-center gap-2.5 rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-bold hover:border-[var(--accent)]"
              >
                <GoogleMark /> Đăng nhập với Google
              </button>
            )}
          </>
        )}
      </div>
      {configured && !profile && !ready && !notice && (
        <p role="status" className="mt-2 text-sm text-[var(--dim)]">Đang tải nút đăng nhập của Google…</p>
      )}
      {notice && (
        <p role="status" className="mt-2.5 rounded-[var(--radius)] bg-[var(--amber-soft)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--amber)]">
          {notice}
        </p>
      )}
    </section>
  );
}
