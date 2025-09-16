import {
  ChevronRight,
  Palette,
  Bell,
  Lock,
  HelpCircle,
  User,
} from "lucide-react";
import Link from "next/link";

const settingsItems = [
  {
    icon: User,
    title: "Profile",
    description: "Manage your account details",
    href: "#",
  },
  {
    icon: Palette,
    title: "Theme & Wallpaper",
    description: "Customize the look of your app with AI",
    href: "/settings/theme",
  },
  {
    icon: Bell,
    title: "Notifications",
    description: "Control your alerts and sounds",
    href: "#",
  },
  {
    icon: Lock,
    title: "Privacy & Security",
    description: "Manage data, hidden chats, and security settings",
    href: "/settings/privacy",
  },
  {
    icon: HelpCircle,
    title: "Help & Support",
    description: "Chat with our AI assistant, Kiran, for help",
    href: "/support",
  },
];

export default function SettingsPage() {
  return (
    <div className="flex h-full flex-col">
      <header className="flex h-16 shrink-0 items-center border-b px-6">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          Settings
        </h1>
      </header>
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <ul className="divide-y divide-border rounded-lg border bg-card">
          {settingsItems.map((item, index) => (
            <li key={index}>
              <Link
                href={item.href}
                className="flex items-center justify-between p-4 transition-colors hover:bg-secondary"
              >
                <div className="flex items-center gap-4">
                  <item.icon className="h-6 w-6 text-muted-foreground" />
                  <div>
                    <h2 className="font-semibold text-card-foreground">
                      {item.title}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
