// Browsers inside apps (Instagram, Facebook, LINE, TikTok): Google refuses
// sign-in from many of them, so the token screen suggests Chrome or Safari.
export const isInAppBrowser = (ua: string) =>
  /Instagram|FBAN|FBAV|FB_IAB|Line\/|musical_ly|BytedanceWebview|TikTok/i.test(
    ua,
  );
