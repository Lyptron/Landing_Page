export type ThemeMode = 'light' | 'dark' | 'auto'
export type AutoStrategy = 'fixed' | 'system'
export type ResolvedTheme = 'light' | 'dark'

export const MODE_KEY = 'lyptron.theme.mode'
export const STRATEGY_KEY = 'lyptron.theme.auto.strategy'

/** Auto follows the device, or by default is dark from 7 in the evening to 7 in the morning. */
export function resolveTheme(mode: ThemeMode, strategy: AutoStrategy, now: Date, prefersDark?: boolean): ResolvedTheme {
  if (mode !== 'auto') return mode
  const hour = now.getHours()
  const dark = strategy === 'system' && prefersDark !== undefined ? prefersDark : hour < 7 || hour >= 19
  return dark ? 'dark' : 'light'
}

/**
 * Sets data-theme on <html> before the first paint, so a page never flashes the wrong colours.
 * The same rules as resolveTheme, written as plain JS because it runs before any code loads.
 */
export const noFlashScript = (defaultMode: ThemeMode) => `(function () {
  try {
    var mode = localStorage.getItem('${MODE_KEY}') || '${defaultMode}';
    var hour = new Date().getHours();
    var dark = localStorage.getItem('${STRATEGY_KEY}') === 'system'
      ? matchMedia('(prefers-color-scheme: dark)').matches
      : hour < 7 || hour >= 19;
    document.documentElement.setAttribute('data-theme', mode === 'light' || mode === 'dark' ? mode : dark ? 'dark' : 'light');
  } catch (e) {}
})();`
