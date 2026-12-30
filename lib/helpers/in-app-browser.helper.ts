// Browsers inside apps (Instagram, Facebook, LINE, TikTok): Google refuses
// sign-in from many of them, so the token screen suggests Chrome or Safari.
export const IN_APP_UA =
  /Instagram|FBAN|FBAV|FB_IAB|Line\/|musical_ly|BytedanceWebview|TikTok/i;

export const isInAppBrowser = (ua: string) => IN_APP_UA.test(ua);
