import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/AdminLayout";
import { GlassButton } from "@/components/ui/glass-button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import MotionWrapper from "@/components/MotionWrapper";
import { toast } from "sonner";
import { Save, CreditCard, Settings2, ToggleLeft, ToggleRight, Construction, Sparkles, Globe, ShieldAlert, Search, X } from "lucide-react";
import { Country } from "country-state-city";
import { Badge } from "@/components/ui/badge";
import { friendlyError } from "@/lib/errors";

interface Setting { id: string; key: string; value: string; description: string | null; }

export default function AdminSettings() {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [editValues, setEditValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await supabase.from("admin_settings").select("*").order("key");
      if (data) {
        setSettings(data as Setting[]);
        const values: Record<string, string> = {};
        data.forEach((s: Setting) => { values[s.key] = s.value; });
        setEditValues(values);
      }
      setLoading(false);
    };
    fetchSettings();
  }, []);

  const saveSetting = async (key: string) => {
    setSaving(true);
    const { error } = await supabase.from("admin_settings").update({ value: editValues[key], updated_at: new Date().toISOString() }).eq("key", key);
    setSaving(false);
    if (error) toast.error(friendlyError(error)); else toast.success(`${key} updated`);
  };

  const activeGateway = editValues["active_payment_gateway"] || "paystack";
  const isMaintenanceOn = editValues["maintenance_mode"] === "true";
  const isManualModeOn = editValues["manual_mode_enabled"] === "true";
  const isWalletActivationRequired = editValues["wallet_activation_required"] !== "false";

  const toggleMaintenanceMode = async () => {
    const newVal = isMaintenanceOn ? "false" : "true";
    setEditValues({ ...editValues, maintenance_mode: newVal });
    const { error } = await supabase.from("admin_settings").update({ value: newVal, updated_at: new Date().toISOString() }).eq("key", "maintenance_mode");
    if (error) toast.error(friendlyError(error)); else toast.success(`Maintenance mode ${newVal === "true" ? "enabled" : "disabled"}`);
  };

  const toggleWalletActivationRequirement = async () => {
    const newVal = isWalletActivationRequired ? "false" : "true";
    const oldVal = isWalletActivationRequired ? "true" : "false";
    setEditValues((current) => ({ ...current, wallet_activation_required: newVal }));
    setSaving(true);
    const { error } = await supabase.from("admin_settings")
      .update({ value: newVal, updated_at: new Date().toISOString() })
      .eq("key", "wallet_activation_required");
    setSaving(false);
    if (error) {
      setEditValues((current) => ({ ...current, wallet_activation_required: oldVal }));
      toast.error(friendlyError(error));
    } else {
      toast.success(newVal === "true" ? "Wallet activation required" : "Wallet activation requirement disabled");
    }
  };

  const setActiveGateway = async (gateway: string) => {
    setEditValues({ ...editValues, active_payment_gateway: gateway });
    const { error } = await supabase.from("admin_settings").update({ value: gateway, updated_at: new Date().toISOString() }).eq("key", "active_payment_gateway");
    if (error) toast.error(friendlyError(error)); else toast.success(`Payment gateway switched to ${gateway}`);
  };

  const toggleManualMode = async () => {
    const newVal = isManualModeOn ? "false" : "true";
    setEditValues({ ...editValues, manual_mode_enabled: newVal });
    const { error } = await supabase.from("admin_settings").update({ value: newVal, updated_at: new Date().toISOString() }).eq("key", "manual_mode_enabled");
    if (error) toast.error(friendlyError(error)); else toast.success(newVal === "true" ? "Switched to Simple mode" : "Switched to Advance mode");
  };

  const aiProvider = editValues["ai_provider"] || "lovable";
  const setAiProvider = async (provider: string) => {
    setEditValues({ ...editValues, ai_provider: provider });
    const defaults: Record<string, string> = {
      lovable: "google/gemini-2.5-flash",
      gemini: "gemini-2.0-flash",
      openai: "gpt-4o-mini",
    };
    await supabase.from("admin_settings").update({ value: provider, updated_at: new Date().toISOString() }).eq("key", "ai_provider");
    if (defaults[provider]) {
      setEditValues((v) => ({ ...v, ai_provider: provider, ai_model: defaults[provider] }));
      await supabase.from("admin_settings").update({ value: defaults[provider], updated_at: new Date().toISOString() }).eq("key", "ai_model");
    }
    toast.success(`AI provider set to ${provider === "lovable" ? "Lovable AI Gateway" : provider === "gemini" ? "Google Gemini (your key)" : "OpenAI (your key)"}`);
  };

  // Location targeting controls
  const [disabledCountriesSearch, setDisabledCountriesSearch] = useState("");
  const allCountries = Country.getAllCountries();

  const disabledCountryKeys = (() => {
    const raw = editValues["disabled_target_countries"] || "";
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.map((s: string) => String(s).toUpperCase());
    } catch {
      return raw.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
    }
    return [];
  })();

  const toggleDisableCountry = async (isoCode: string) => {
    const upper = isoCode.toUpperCase();
    let nextKeys: string[];
    if (disabledCountryKeys.includes(upper)) {
      nextKeys = disabledCountryKeys.filter((k) => k !== upper);
    } else {
      nextKeys = [...disabledCountryKeys, upper];
    }
    const valStr = JSON.stringify(nextKeys);
    setEditValues({ ...editValues, disabled_target_countries: valStr });

    const existing = settings.find((s) => s.key === "disabled_target_countries");
    if (existing) {
      const { error } = await supabase
        .from("admin_settings")
        .update({ value: valStr, updated_at: new Date().toISOString() })
        .eq("key", "disabled_target_countries");
      if (error) toast.error(friendlyError(error));
      else toast.success(`Updated disabled countries`);
    } else {
      const { error } = await supabase.from("admin_settings").insert({
        key: "disabled_target_countries",
        value: valStr,
        description: "Disabled country location selection for advertisers",
      });
      if (error) toast.error(friendlyError(error));
      else toast.success(`Updated disabled countries`);
    }
  };

  const filteredCountriesForAdmin = allCountries.filter((c) => {
    if (!disabledCountriesSearch.trim()) return true;
    const term = disabledCountriesSearch.toLowerCase();
    return c.name.toLowerCase().includes(term) || c.isoCode.toLowerCase().includes(term);
  });

  const paystackSettings = settings.filter(s => s.key.includes("paystack"));
  const flutterwaveSettings = settings.filter(s => s.key.includes("flutterwave"));
  const platformSettings = settings.filter(s => !s.key.includes("paystack") && !s.key.includes("flutterwave") && s.key !== "active_payment_gateway" && !s.key.startsWith("ai_") && s.key !== "disabled_target_countries");
  const aiModelSetting = settings.find(s => s.key === "ai_model");


  const SettingRow = ({ setting }: { setting: Setting }) => (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{setting.description || setting.key}</Label>
      <div className="flex gap-2">
        <Input
          value={editValues[setting.key] || ""}
          onChange={(e) => setEditValues({ ...editValues, [setting.key]: e.target.value })}
          type={setting.key.includes("secret") ? "password" : "text"}
          maxLength={500}
          className="text-sm"
        />
        <GlassButton size="sm" variant="secondary" onClick={() => saveSetting(setting.key)} disabled={saving}>
          <Save className="h-3.5 w-3.5" />
        </GlassButton>
      </div>
    </div>
  );

  return (
    <AdminLayout>
      <MotionWrapper className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Platform Settings</h1>
          <p className="text-sm text-muted-foreground">Configure API keys, payment gateways, and platform options</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>
        ) : (
          <>
            {/* Maintenance Mode */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Construction className="h-5 w-5 text-amber-500" />
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Maintenance Mode</h3>
                    <p className="text-xs text-muted-foreground">When enabled, new advertisers without an activated wallet will see an "Under Development" page</p>
                  </div>
                </div>
                <Switch checked={isMaintenanceOn} onCheckedChange={toggleMaintenanceMode} />
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-primary" />
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Wallet activation requirement</h3>
                    <p className="max-w-xl text-xs text-muted-foreground">
                      When on, advertisers must activate their wallet before accessing campaign tools. When off, registered advertisers can use the workspace without activation; campaign purchases still require enough funds.
                    </p>
                  </div>
                </div>
                <Switch checked={isWalletActivationRequired} onCheckedChange={toggleWalletActivationRequirement} disabled={saving} aria-label="Require wallet activation" />
              </div>
            </div>

            {/* Disabled Countries for Advertiser Location Selection */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-destructive" />
                <div>
                  <h3 className="text-sm font-medium text-foreground">Location Selection by Country</h3>
                  <p className="text-xs text-muted-foreground">
                    Disable specific countries so advertisers cannot select them as target campaign locations (e.g., United States).
                  </p>
                </div>
              </div>

              {disabledCountryKeys.length > 0 && (
                <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 space-y-2">
                  <p className="text-xs font-semibold text-destructive flex items-center gap-1.5">
                    <ShieldAlert className="h-3.5 w-3.5" /> Currently Disabled Countries ({disabledCountryKeys.length}):
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {disabledCountryKeys.map((iso) => {
                      const country = allCountries.find((c) => c.isoCode === iso);
                      return (
                        <Badge key={iso} variant="destructive" className="gap-1.5 text-xs font-medium px-2.5 py-1">
                          {country?.flag || "🌐"} {country?.name || iso}
                          <X
                            className="h-3 w-3 cursor-pointer hover:opacity-80 ml-1"
                            onClick={() => toggleDisableCountry(iso)}
                          />
                        </Badge>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search countries to disable/enable (e.g. United States, United Kingdom)..."
                  value={disabledCountriesSearch}
                  onChange={(e) => setDisabledCountriesSearch(e.target.value)}
                  className="pl-8 text-xs bg-background/50 h-9"
                />
              </div>

              <div className="max-h-56 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5 p-2 rounded-lg border border-border/60 bg-background/30">
                {filteredCountriesForAdmin.map((c) => {
                  const isDisabled = disabledCountryKeys.includes(c.isoCode.toUpperCase());
                  return (
                    <button
                      key={c.isoCode}
                      type="button"
                      onClick={() => toggleDisableCountry(c.isoCode)}
                      className={`flex items-center justify-between p-2 rounded-md text-xs text-left transition-colors ${
                        isDisabled
                          ? "bg-destructive/15 border border-destructive/30 text-destructive font-semibold"
                          : "hover:bg-muted/50 text-foreground"
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span>{c.flag}</span>
                        <span className="truncate">{c.name}</span>
                      </div>
                      {isDisabled ? (
                        <ShieldAlert className="h-3.5 w-3.5 text-destructive shrink-0" />
                      ) : (
                        <span className="text-[10px] text-muted-foreground shrink-0">Allowed</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simple vs Advance Mode */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <ToggleRight className="h-5 w-5 text-primary" />
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Simple mode {isManualModeOn ? "(ON)" : "(OFF — Advance mode is live)"}</h3>
                    <p className="text-xs text-muted-foreground max-w-md">
                      When ON, advertisers launch campaigns with just an app / website / song / video link — no SDK, no API keys. Every campaign is reviewed and approved manually by a Karbali official. Turn OFF to run Advance mode (full API tracking + auto-approval).
                    </p>
                  </div>
                </div>
                <Switch checked={isManualModeOn} onCheckedChange={toggleManualMode} />
              </div>
            </div>

            {/* Gateway Selector */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-medium text-foreground">Active Payment Gateway</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {["paystack", "flutterwave"].map(gw => (
                  <button
                    key={gw}
                    onClick={() => setActiveGateway(gw)}
                    className={`rounded-lg border p-4 text-left transition-colors ${
                      activeGateway === gw
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium capitalize text-foreground">{gw}</span>
                      {activeGateway === gw ? (
                        <ToggleRight className="h-5 w-5 text-primary" />
                      ) : (
                        <ToggleLeft className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {gw === "paystack" ? "NGN payments via Paystack" : "NGN & USD payments via Flutterwave"}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* AI Provider */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-medium text-foreground">Karbali Assistant — AI Provider</h3>
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                Choose how the assistant thinks. Lovable Gateway is included in your plan (no key needed). Gemini and OpenAI let you use your own API key.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                {[
                  { id: "lovable", label: "Lovable Gateway", desc: "Included. Gemini 2.5 Flash by default." },
                  { id: "gemini", label: "Google Gemini", desc: "Bring your own Gemini API key." },
                  { id: "openai", label: "OpenAI", desc: "Bring your own OpenAI API key." },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setAiProvider(opt.id)}
                    className={`rounded-lg border p-3 text-left transition-colors ${
                      aiProvider === opt.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">{opt.label}</span>
                      {aiProvider === opt.id ? <ToggleRight className="h-4 w-4 text-primary" /> : <ToggleLeft className="h-4 w-4 text-muted-foreground" />}
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1">{opt.desc}</p>
                  </button>
                ))}
              </div>
              {aiModelSetting && <SettingRow setting={aiModelSetting} />}
              {aiProvider !== "lovable" && (
                <p className="text-[11px] text-muted-foreground mt-3">
                  Make sure the secret <code className="text-primary">{aiProvider === "gemini" ? "GEMINI_API_KEY" : "OPENAI_API_KEY"}</code> is set in your project secrets. If it's missing, the assistant will show an error and fall back to Lovable Gateway won't happen automatically.
                </p>
              )}
            </div>

            {/* Paystack Keys */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-medium text-foreground mb-4">Paystack API Keys</h3>
              <div className="space-y-4">
                {paystackSettings.map(s => <SettingRow key={s.key} setting={s} />)}
              </div>
            </div>

            {/* Flutterwave Keys */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-medium text-foreground mb-4">Flutterwave API Keys</h3>
              <div className="space-y-4">
                {flutterwaveSettings.map(s => <SettingRow key={s.key} setting={s} />)}
              </div>
            </div>


            {/* Platform Settings */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Settings2 className="h-4 w-4 text-muted-foreground" />
                <h3 className="text-sm font-medium text-foreground">Platform Settings</h3>
              </div>
              <div className="space-y-4">
                {platformSettings.map(s => <SettingRow key={s.key} setting={s} />)}
              </div>
            </div>
          </>
        )}
      </MotionWrapper>
    </AdminLayout>
  );
}
