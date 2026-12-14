import {
  AlertCircle,
  CalendarClock,
  ClipboardList,
  Package,
} from "lucide-react";

export const mockCredentials = {
  username: "admin",
  password: "admin123",
} as const;

export const exampleBatches = [
  {
    product: "Bio-Vollmilch",
    category: "Milchprodukte",
    batch: "CH-1042",
    expiry: "02.12.2026",
    quantity: "8 Stück",
    status: "Abgelaufen",
  },
  {
    product: "Naturjoghurt",
    category: "Milchprodukte",
    batch: "CH-1048",
    expiry: "03.12.2026",
    quantity: "12 Stück",
    status: "Heute",
  },
  {
    product: "Roggenbrot",
    category: "Backwaren",
    batch: "CH-1051",
    expiry: "05.12.2026",
    quantity: "6 Stück",
    status: "Bald",
  },
  {
    product: "Blattsalat",
    category: "Obst & Gemüse",
    batch: "CH-1057",
    expiry: "08.12.2026",
    quantity: "10 Stück",
    status: "Bald",
  },
  {
    product: "Gouda",
    category: "Milchprodukte",
    batch: "CH-1063",
    expiry: "15.12.2026",
    quantity: "5 Stück",
    status: "In Ordnung",
  },
  {
    product: "Haferdrink",
    category: "Getränke",
    batch: "CH-1068",
    expiry: "20.12.2026",
    quantity: "9 Stück",
    status: "In Ordnung",
  },
] as const;

export function statusStylesCheck(date: Date) {
  const statusStyles = {
    Abgelaufen: "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300",
    Heute:
      "bg-orange-50 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300",
    Bald: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
    InOrdnung:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
  };
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );

  const diffTime = targetDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return statusStyles.Abgelaufen;
  }
  if (diffDays === 0) {
    return statusStyles.Heute;
  }
  if (diffDays <= 7) {
    return statusStyles.Bald;
  }

  return statusStyles.InOrdnung;
}
export const summary = [
  {
    label: "Chargen insgesamt",
    value: exampleBatches.length,
    description: "Im Beispiel erfasst",
    icon: Package,
    iconStyle:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
  },
  {
    label: "Abgelaufen",
    value: exampleBatches.filter((batch) => batch.status === "Abgelaufen")
      .length,
    description: "MHD bereits überschritten",
    icon: AlertCircle,
    iconStyle: "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300",
  },
  {
    label: "Heute fällig",
    value: exampleBatches.filter((batch) => batch.status === "Heute").length,
    description: "MHD am Stichtag",
    icon: CalendarClock,
    iconStyle:
      "bg-orange-50 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300",
  },
  {
    label: "Demnächst fällig",
    value: exampleBatches.filter((batch) => batch.status === "Bald").length,
    description: "Innerhalb der nächsten 7 Tage",
    icon: ClipboardList,
    iconStyle:
      "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
  },
];
