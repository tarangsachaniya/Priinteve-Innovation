import type { FaqItem, ProductSlug } from "./types";

export type AppPlatform = "android" | "android-tv" | "windows" | "macos";

/**
 * Where an app's latest build is published. Each product backend has the public
 * "latest release" endpoint its apps update themselves from, so the page always
 * links the current S3 file without a website deploy.
 */
export type ReleaseSource =
  | { api: "ventadot"; platform: string }
  | { api: "salonly" }
  | { api: "printeve"; platform: string };

export type AppBuild = { label: string; source: ReleaseSource };

export type DownloadApp = {
  id: string;
  name: string;
  platform: AppPlatform;
  audience: string;
  text: string;
  requirement: string;
  /** one build, or a 64-bit and 32-bit pair for Windows; the first is the recommended one */
  builds: AppBuild[];
};

export type DownloadGroup = { slug: ProductSlug; name: string; intro: string; href: string; apps: DownloadApp[] };

export const platformLabel: Record<AppPlatform, string> = {
  android: "Android",
  "android-tv": "Android TV",
  windows: "Windows",
  macos: "macOS",
};

const ventadot = (platform: string): ReleaseSource => ({ api: "ventadot", platform });
const printeve = (platform: string): ReleaseSource => ({ api: "printeve", platform });

export const downloadGroups: DownloadGroup[] = [
  {
    slug: "ventadot",
    name: "VentaDot",
    href: "/products/ventadot",
    intro: "Run your restaurant from the counter, the kitchen and your phone. Guests still order from their own phone browser, with nothing to install.",
    apps: [
      {
        id: "ventadot-owner-windows",
        name: "VentaDot Owner Desktop",
        platform: "windows",
        audience: "For owners and cashiers",
        text: "Live orders, billing, KOT printing and reports at the counter.",
        requirement: "Windows 10 or 11, 64-bit",
        builds: [{ label: "Download for Windows", source: ventadot("win32") }],
      },
      {
        id: "ventadot-owner-macos",
        name: "VentaDot Owner Desktop",
        platform: "macos",
        audience: "For owners and cashiers",
        text: "The same counter app for Mac: orders, billing and reports.",
        requirement: "macOS on Apple silicon (M1 or later)",
        builds: [{ label: "Download for Mac", source: ventadot("darwin") }],
      },
      {
        id: "ventadot-owner-android",
        name: "VentaDot Owner",
        platform: "android",
        audience: "For owners on the move",
        text: "Watch orders, sales and tables from your phone, wherever you are.",
        requirement: "Android 8 or later",
        builds: [{ label: "Download APK", source: ventadot("mobile-android") }],
      },
      {
        id: "ventadot-dbs-android",
        name: "VentaDot DBS",
        platform: "android",
        audience: "For the kitchen and pickup counter",
        text: "Kitchen and pickup display boards for Android tablets.",
        requirement: "Android tablet, Android 8 or later",
        builds: [{ label: "Download APK", source: ventadot("dbs-android") }],
      },
      {
        id: "ventadot-dbs-tv",
        name: "VentaDot DBS TV",
        platform: "android-tv",
        audience: "For kitchen and pickup screens",
        text: "Show kitchen tickets and ready-for-pickup numbers on a big screen.",
        requirement: "Android TV or Google TV device",
        builds: [{ label: "Download APK", source: ventadot("androidtv") }],
      },
    ],
  },
  {
    slug: "xerox-buddy",
    name: "Xerox Buddy",
    href: "/products/xerox-buddy",
    intro: "The shop-side app that receives QR uploads and sends each job to the right printer. Customers upload from their phone browser.",
    apps: [
      {
        id: "xerox-buddy-windows",
        name: "Xerox Buddy Desktop",
        platform: "windows",
        audience: "For print and xerox shops",
        text: "Receive print jobs, route them to your printers and track sales.",
        requirement: "Windows 10 or 11",
        builds: [
          { label: "Download 64-bit", source: ventadot("zerox-win32") },
          { label: "32-bit", source: ventadot("zerox-win32-ia32") },
        ],
      },
    ],
  },
  {
    slug: "salonly",
    name: "Salonly",
    href: "/products/salonly",
    intro: "Manage bookings, staff and your day from your phone. Clients book online with no app to install.",
    apps: [
      {
        id: "salonly-android",
        name: "Salonly",
        platform: "android",
        audience: "For salon owners and staff",
        text: "Today's appointments, walk-ins, staff schedules and payments.",
        requirement: "Android 8 or later",
        builds: [{ label: "Download APK", source: { api: "salonly" } }],
      },
    ],
  },
  {
    slug: "priinteve-printing",
    name: "Priinteve Printing",
    href: "/print",
    intro: "Order custom printing from your phone, and the partner app that print shops use to accept and fulfil those orders.",
    apps: [
      {
        id: "priinteve-android",
        name: "Priinteve",
        platform: "android",
        audience: "For customers",
        text: "Order prints, upload artwork, track deliveries and download GST invoices.",
        requirement: "Android 8 or later",
        builds: [{ label: "Download APK", source: printeve("android") }],
      },
      {
        id: "printer-priinteve-windows",
        name: "Printer Priinteve",
        platform: "windows",
        audience: "For Priinteve print partners",
        text: "New orders pop up instantly, with every job, file and status in one place.",
        requirement: "Windows 10 or 11",
        builds: [
          { label: "Download 64-bit", source: printeve("windows-x64") },
          { label: "32-bit", source: printeve("windows-ia32") },
        ],
      },
    ],
  },
];

export const hasDownloads = (slug: ProductSlug) => downloadGroups.some((g) => g.slug === slug);

export const downloadsPage = {
  seo: {
    title: "Download Priinteve Apps | Android, Windows & macOS",
    description:
      "Download the official VentaDot, Xerox Buddy, Salonly and Priinteve Printing apps for Android, Android TV, Windows and macOS, always the latest version.",
    keywords: "VentaDot app download, Xerox Buddy desktop download, Salonly app APK, Priinteve app download",
  },
  h1: "Download the Priinteve apps",
  em: "Priinteve apps",
  intro:
    "Official installers for our products on Android, Android TV, Windows and macOS. Every link is the latest published version, and the apps keep themselves up to date after you install them.",
  faq: [
    {
      q: "Why aren't the Android apps on the Play Store?",
      a: "They are published here directly for now. Each APK is the official build signed by Priinteve, and it updates itself in-app whenever we release a new version.",
    },
    {
      q: "Android says the app is from an unknown source. Is it safe?",
      a: "Yes. Android shows this for any app installed outside the Play Store. Allow installs for your browser once, open the downloaded file and tap Install. Only download Priinteve apps from this page.",
    },
    {
      q: "Which Windows version should I download?",
      a: "Choose 64-bit. Almost every PC from the last ten years runs 64-bit Windows. Pick 32-bit only if Settings › System › About shows \"32-bit operating system\".",
    },
    {
      q: "Windows shows \"Windows protected your PC\". What do I do?",
      a: "Click More info, then Run anyway. Windows shows this for newer apps until they have been installed widely. The installer is the official Priinteve build.",
    },
    {
      q: "macOS says the app can't be opened. What do I do?",
      a: "Open the downloaded .dmg, drag the app to Applications, then right-click it and choose Open. You only need to do this the first time. The Mac app needs an Apple silicon Mac (M1 or later).",
    },
    {
      q: "Is there an iPhone or iPad app?",
      a: "Not yet. On iPhone and iPad, use each product in the browser: everything customers and staff need works there.",
    },
  ] satisfies FaqItem[],
};
