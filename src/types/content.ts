export type IconName =
  | "activity"
  | "arrow-down"
  | "arrow-right"
  | "bed"
  | "book"
  | "building"
  | "calendar"
  | "check"
  | "chevron-down"
  | "close"
  | "clock"
  | "coffee"
  | "departures"
  | "door"
  | "globe"
  | "guests"
  | "home"
  | "inbox"
  | "image"
  | "location"
  | "lock"
  | "menu"
  | "message"
  | "occupancy"
  | "phone"
  | "settings"
  | "shower"
  | "spark"
  | "sun"
  | "tag"
  | "tool"
  | "users"
  | "utensils"
  | "wifi";

export type StatusTone =
  | "accent"
  | "danger"
  | "neutral"
  | "success"
  | "warning";

export interface ImageAsset {
  readonly src: string;
  readonly alt: string;
  readonly height?: number;
  readonly width?: number;
}

export interface LinkItem {
  readonly label: string;
  readonly href: string;
}

export interface AdminDashboardContent {
  readonly brand: {
    readonly name: string;
    readonly descriptor: string;
  };
  readonly navigation: readonly {
    readonly label: string;
    readonly href: string;
    readonly icon: IconName;
    readonly active?: boolean;
    readonly badge?: string;
  }[];
  readonly properties: readonly {
    readonly id: string;
    readonly name: string;
    readonly location: string;
  }[];
  readonly selectedPropertyId: string;
  readonly header: {
    readonly eyebrow: string;
    readonly title: string;
    readonly dateLabel: string;
    readonly notificationLabel: string;
  };
  readonly metrics: readonly {
    readonly label: string;
    readonly value: string;
    readonly detail: string;
    readonly icon: IconName;
    readonly tone: "accent" | "primary" | "sand" | "success";
  }[];
  readonly occupancy: {
    readonly title: string;
    readonly rate: number;
    readonly occupiedLabel: string;
    readonly occupiedValue: string;
    readonly availableLabel: string;
    readonly availableValue: string;
    readonly comparison: string;
  };
  readonly arrivals: {
    readonly title: string;
    readonly actionLabel: string;
    readonly entries: readonly MovementEntry[];
  };
  readonly departures: {
    readonly title: string;
    readonly actionLabel: string;
    readonly entries: readonly MovementEntry[];
  };
  readonly requests: {
    readonly title: string;
    readonly actionLabel: string;
    readonly entries: readonly {
      readonly id: string;
      readonly guest: string;
      readonly detail: string;
      readonly received: string;
      readonly status: string;
      readonly tone: StatusTone;
    }[];
  };
  readonly rooms: {
    readonly title: string;
    readonly subtitle: string;
    readonly legend: readonly {
      readonly label: string;
      readonly count: number;
      readonly tone: StatusTone;
    }[];
    readonly entries: readonly {
      readonly id: string;
      readonly name: string;
      readonly type: string;
      readonly status: string;
      readonly detail: string;
      readonly tone: StatusTone;
    }[];
  };
  readonly week: {
    readonly title: string;
    readonly range: string;
    readonly days: readonly {
      readonly day: string;
      readonly date: string;
      readonly arrivals: number;
      readonly departures: number;
      readonly occupancy: string;
      readonly isToday?: boolean;
    }[];
  };
  readonly activity: {
    readonly title: string;
    readonly entries: readonly {
      readonly id: string;
      readonly title: string;
      readonly detail: string;
      readonly time: string;
      readonly icon: IconName;
    }[];
  };
  readonly provisionalNotice: string;
}

export interface MovementEntry {
  readonly id: string;
  readonly guest: string;
  readonly room: string;
  readonly time: string;
  readonly status: string;
  readonly tone: StatusTone;
}
