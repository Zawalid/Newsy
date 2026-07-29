import { AppearanceSettings } from './_components/appearance-settings';
import { ScanSection } from './_components/scan-section';
import { AccountSettings } from './_components/account-settings';

export default function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1 text-sm">Manage your preferences, scanning, and account.</p>
      </div>
      <AppearanceSettings />
      <ScanSection />
      <AccountSettings />
    </div>
  );
}
