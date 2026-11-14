import { PalettePreset, ThemeCustomization, ThemeMode, ThemeVariables } from '../types';

export const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: 'lavender',
    name: 'Лавандовий графіт',
    description: 'Типова м’яка лаванда та чорнильний графіт',
    light: {
      bgCanvas: '#F6F6FB',
      bgCard: '#FDFDFF',
      bgSubtle: '#ECECF6',
      borderHairline: '#E0E0EF',
      textPrimary: '#23232E',
      textSecondary: '#666680',
      accent: '#6469A6',
      accentHover: '#555A98',
      accentFg: '#FDFDFF',
      tagBg: '#E3E4F5',
      tagText: '#3F4380',
    },
    dark: {
      bgCanvas: '#15151C',
      bgCard: '#1D1D27',
      bgSubtle: '#252533',
      borderHairline: '#333344',
      textPrimary: '#E8E8F2',
      textSecondary: '#9E9EB8',
      accent: '#A9ADE6',
      accentHover: '#BFC2EE',
      accentFg: '#15151C',
      tagBg: '#2A2B42',
      tagText: '#C6C9F0',
    },
  },
  {
    id: 'parchment',
    name: 'Теплий пергамент',
    description: 'Кремовий папір і пастельна охра',
    light: {
      bgCanvas: '#FAF7F2',
      bgCard: '#FFFDF9',
      bgSubtle: '#F1ECE3',
      borderHairline: '#E6DFD3',
      textPrimary: '#2A2520',
      textSecondary: '#6E655C',
      accent: '#8A6D53',
      accentHover: '#755B44',
      accentFg: '#FFFDF9',
      tagBg: '#EFE7DC',
      tagText: '#5C4532',
    },
    dark: {
      bgCanvas: '#191714',
      bgCard: '#221F1B',
      bgSubtle: '#2B2722',
      borderHairline: '#3B352E',
      textPrimary: '#EFEAE2',
      textSecondary: '#B3A99B',
      accent: '#D4B499',
      accentHover: '#E2C8B2',
      accentFg: '#191714',
      tagBg: '#332C24',
      tagText: '#E5CFB8',
    },
  },
  {
    id: 'sage',
    name: 'Шавлієвий туман',
    description: 'Спокійний м’ятно-зелений пастель',
    light: {
      bgCanvas: '#F4F8F6',
      bgCard: '#FBFEFC',
      bgSubtle: '#E8F0EC',
      borderHairline: '#D7E3DC',
      textPrimary: '#1E2924',
      textSecondary: '#5A6E64',
      accent: '#4F7A65',
      accentHover: '#416654',
      accentFg: '#FBFEFC',
      tagBg: '#DFECE5',
      tagText: '#2E5241',
    },
    dark: {
      bgCanvas: '#131A17',
      bgCard: '#1A231F',
      bgSubtle: '#222E29',
      borderHairline: '#2F3E37',
      textPrimary: '#E4EDE8',
      textSecondary: '#99AEA3',
      accent: '#9AC4AE',
      accentHover: '#B2D4C2',
      accentFg: '#131A17',
      tagBg: '#23332B',
      tagText: '#BFE0CE',
    },
  },
  {
    id: 'rose',
    name: 'Приглушена троянда',
    description: 'Пудровий пил та м’який сливовий тон',
    light: {
      bgCanvas: '#FAF5F7',
      bgCard: '#FFFCFD',
      bgSubtle: '#F2E9ED',
      borderHairline: '#E8DAE0',
      textPrimary: '#2D2227',
      textSecondary: '#735E67',
      accent: '#996277',
      accentHover: '#825063',
      accentFg: '#FFFCFD',
      tagBg: '#F2E1E8',
      tagText: '#69394C',
    },
    dark: {
      bgCanvas: '#1B1518',
      bgCard: '#241C20',
      bgSubtle: '#2E2429',
      borderHairline: '#3F3239',
      textPrimary: '#F2E8EC',
      textSecondary: '#B59FA8',
      accent: '#DDA6BB',
      accentHover: '#E8BCCB',
      accentFg: '#1B1518',
      tagBg: '#382830',
      tagText: '#ECC4D3',
    },
  },
  {
    id: 'sky',
    name: 'Ранкове небо',
    description: 'Димчасто-блакитний і морський графіт',
    light: {
      bgCanvas: '#F4F7FB',
      bgCard: '#FCFDFF',
      bgSubtle: '#E9EFF7',
      borderHairline: '#D9E2EE',
      textPrimary: '#1F2630',
      textSecondary: '#5B687A',
      accent: '#52749C',
      accentHover: '#446185',
      accentFg: '#FCFDFF',
      tagBg: '#E1EAF5',
      tagText: '#2E4B6E',
    },
    dark: {
      bgCanvas: '#14181F',
      bgCard: '#1B212A',
      bgSubtle: '#232B36',
      borderHairline: '#323D4C',
      textPrimary: '#E6ECF5',
      textSecondary: '#9BA8BC',
      accent: '#9BBCE3',
      accentHover: '#B4CEEC',
      accentFg: '#14181F',
      tagBg: '#243040',
      tagText: '#C4D9F2',
    },
  },
  {
    id: 'stone',
    name: 'Нейтральний алебастр',
    description: 'Стриманий камінь і м’який монохром',
    light: {
      bgCanvas: '#F6F6F7',
      bgCard: '#FFFFFF',
      bgSubtle: '#ECECEE',
      borderHairline: '#DFDFE4',
      textPrimary: '#222226',
      textSecondary: '#686870',
      accent: '#595966',
      accentHover: '#474752',
      accentFg: '#FFFFFF',
      tagBg: '#E8E8EC',
      tagText: '#383842',
    },
    dark: {
      bgCanvas: '#161618',
      bgCard: '#1E1E22',
      bgSubtle: '#27272C',
      borderHairline: '#36363E',
      textPrimary: '#EBEBEF',
      textSecondary: '#A2A2AD',
      accent: '#B8B8C4',
      accentHover: '#CCCCD6',
      accentFg: '#161618',
      tagBg: '#2C2C33',
      tagText: '#D4D4DF',
    },
  },
];

export const CUSTOM_PASTEL_SWATCHES = {
  accents: [
    { label: 'Лавандовий', hex: '#6469A6' },
    { label: 'Шавлія', hex: '#5D8571' },
    { label: 'Димчастий синій', hex: '#5B7B9E' },
    { label: 'Пудрова троянда', hex: '#9D6B7E' },
    { label: 'Тепла охра', hex: '#94765A' },
    { label: 'Кам’яний сірий', hex: '#636670' },
  ],
  lightCanvases: [
    { label: 'Лавандовий сніг', canvas: '#F6F6FB', card: '#FDFDFF' },
    { label: 'Теплий льон', canvas: '#FAF7F2', card: '#FFFDF9' },
    { label: 'Світла м’ята', canvas: '#F3F7F5', card: '#FBFEFC' },
    { label: 'Пудровий крем', canvas: '#FAF5F7', card: '#FFFCFD' },
    { label: 'Ранкова імла', canvas: '#F4F7FB', card: '#FCFDFF' },
    { label: 'Алебастр', canvas: '#F6F6F7', card: '#FFFFFF' },
  ],
  darkCanvases: [
    { label: 'Чорнильний графіт', canvas: '#15151C', card: '#1D1D27' },
    { label: 'Темний еспресо', canvas: '#191714', card: '#221F1B' },
    { label: 'Нічний ліс', canvas: '#131A17', card: '#1A231F' },
    { label: 'Сливовий вечір', canvas: '#1B1518', card: '#241C20' },
    { label: 'Морська глибина', canvas: '#14181F', card: '#1B212A' },
    { label: 'Теплий антрацит', canvas: '#161618', card: '#1E1E22' },
  ],
};

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const num = parseInt(
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean,
    16,
  );
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
  );
}

function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  return rgbToHex(
    a.r * (1 - w) + b.r * w,
    a.g * (1 - w) + b.g * w,
    a.b * (1 - w) + b.b * w,
  );
}

function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function resolveThemeVariables(
  customization: ThemeCustomization,
  mode: ThemeMode,
): ThemeVariables {
  const basePreset =
    PALETTE_PRESETS.find((p) => p.id === customization.paletteId) ||
    PALETTE_PRESETS[0];

  if (customization.paletteId !== 'custom') {
    return mode === 'light' ? basePreset.light : basePreset.dark;
  }

  const defaultVars = mode === 'light' ? basePreset.light : basePreset.dark;
  const bgCanvas = customization.customCanvas || defaultVars.bgCanvas;
  const bgCard =
    customization.customCard ||
    (mode === 'light'
      ? mixHex(bgCanvas, '#FFFFFF', 0.65)
      : mixHex(bgCanvas, '#FFFFFF', 0.05));

  const rawAccent = customization.customAccent || defaultVars.accent;
  // Ensure accent stays comfortable & legible for the active mode
  const accent =
    mode === 'light'
      ? getRelativeLuminance(rawAccent) > 0.45
        ? mixHex(rawAccent, '#1C1C26', 0.35)
        : rawAccent
      : getRelativeLuminance(rawAccent) < 0.32
        ? mixHex(rawAccent, '#FFFFFF', 0.42)
        : rawAccent;

  const accentHover =
    mode === 'light'
      ? mixHex(accent, '#000000', 0.14)
      : mixHex(accent, '#FFFFFF', 0.18);

  const accentFg =
    getRelativeLuminance(accent) > 0.38 ? '#15151C' : '#FDFDFF';

  const borderHairline =
    mode === 'light'
      ? mixHex(bgCanvas, '#23232E', 0.11)
      : mixHex(bgCanvas, '#FFFFFF', 0.14);

  const bgSubtle =
    mode === 'light'
      ? mixHex(bgCanvas, '#23232E', 0.05)
      : mixHex(bgCanvas, '#FFFFFF', 0.08);

  const tagBg =
    mode === 'light'
      ? mixHex(bgCanvas, accent, 0.16)
      : mixHex(bgCanvas, accent, 0.22);

  const tagText =
    mode === 'light'
      ? mixHex(accent, '#15151C', 0.32)
      : mixHex(accent, '#FFFFFF', 0.38);

  return {
    bgCanvas,
    bgCard,
    bgSubtle,
    borderHairline,
    textPrimary: defaultVars.textPrimary,
    textSecondary: defaultVars.textSecondary,
    accent,
    accentHover,
    accentFg,
    tagBg,
    tagText,
  };
}
