import { useEffect, useState, useCallback } from "react";
import type { TelegramUser, WebAppInitData } from "../types";

// Telegram Bot Token from @BotFather — set via VITE_BOT_TOKEN env var
export const BOT_TOKEN = import.meta.env.VITE_BOT_TOKEN ?? "";

export const getWebAppUrl = () => {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return "";
};

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: WebAppInitData;
  version: string;
  platform: string;
  colorScheme: "light" | "dark";
  themeParams: Record<string, string>;
  isExpanded: boolean;
  viewportHeight: number;
  viewportWidth: number;
  mainButton: {
    show: () => void;
    hide: () => void;
    setText: (text: string) => void;
    onClick: (fn: () => void) => void;
    offClick: (fn: () => void) => void;
    showProgress: () => void;
    hideProgress: () => void;
  };
  backButton: {
    show: () => void;
    hide: () => void;
    onClick: (fn: () => void) => void;
    offClick: (fn: () => void) => void;
  };
  sendData: (data: string) => void;
  close: () => void;
  expand: () => void;
  ready: () => void;
}

export function useTelegram() {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null);
  const [user, setUser] = useState<TelegramUser | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isWebApp, setIsWebApp] = useState(false);

  useEffect(() => {
    const tg = window as unknown as { Telegram?: { WebApp: TelegramWebApp } };

    if (!tg?.Telegram?.WebApp) {
      // Running outside Telegram - mock mode for development
      setIsReady(true);
      setIsWebApp(false);
      setUser({
        id: 0,
        first_name: "Demo",
        language_code: "ru",
      } as TelegramUser);
      return;
    }

    setIsWebApp(true);

    try {
      const wa = tg.Telegram.WebApp;
      wa.ready();
      wa.expand();

      setUser(wa.initDataUnsafe.user ?? null);
      setWebApp(wa);
      setIsReady(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to initialize Telegram WebApp"
      );
      setIsReady(true);
    }
  }, []);

  const sendData = useCallback((data: string) => {
    const tg = window as unknown as { Telegram?: { WebApp: TelegramWebApp } };
    tg.Telegram?.WebApp.sendData(data);
  }, []);

  const showMainButton = useCallback(
    (text: string, onClick: () => void) => {
      const tg = window as unknown as { Telegram?: { WebApp: TelegramWebApp } };
      const wa = tg.Telegram?.WebApp;
      if (!wa) return () => {};
      wa.mainButton.setText(text);
      wa.mainButton.onClick(onClick);
      wa.mainButton.show();
      return () => {
        wa.mainButton.offClick(onClick);
        wa.mainButton.hide();
      };
    },
    []
  );

  const sendToBot = useCallback(
    async (text: string) => {
      const tg = window as unknown as { Telegram?: { WebApp: TelegramWebApp } };
      const wa = tg.Telegram?.WebApp;

      // Prefer WebApp.sendData for Mini Apps (no CORS issues)
      if (wa) {
        try {
          wa.sendData(text);
          return true;
        } catch {
          // fall through to API fallback
        }
      }

      // Fallback: direct Bot API call (may be blocked by CORS from web)
      const initData = tg.Telegram?.WebApp?.initData;
      if (!initData || !BOT_TOKEN) return false;

      try {
        const response = await fetch(
          `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: user?.id,
              text,
              parse_mode: "HTML",
            }),
          }
        );
        return response.ok;
      } catch {
        return false;
      }
    },
    [BOT_TOKEN, user?.id]
  );

  return { webApp, user, isReady, isWebApp, error, sendData, showMainButton, sendToBot };
}