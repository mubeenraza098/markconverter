import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ConversionSettings {
  cssFramework: "none" | "bootstrap" | "tailwind";
  codeHighlighting: "none" | "prism" | "highlight";
  theme: "default" | "github" | "minimal";
  customUrl: string;
}

interface SettingsPanelProps {
  settings: ConversionSettings;
  onChange: (settings: ConversionSettings) => void;
}

export function SettingsPanel({ settings, onChange }: SettingsPanelProps) {
  const handleChange = (key: keyof ConversionSettings, value: string) => {
    onChange({
      ...settings,
      [key]: value,
    });
  };

  return (
    <Card className="border-gray-200 bg-white p-4 mb-6" data-testid="card-settings-panel">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Settings</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Custom URL Name */}
        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-2">
            HTML Title
          </Label>
          <Input
            type="text"
            value={settings.customUrl}
            onChange={(e) => handleChange("customUrl", e.target.value)}
            placeholder="MDconvert to HTML"
            className="w-full"
            data-testid="input-custom-url"
          />
          <p className="text-xs text-gray-500 mt-1">Will show as "{settings.customUrl || 'MDconvert to HTML'} - HTML"</p>
        </div>

        {/* CSS Framework Selection */}
        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-2">
            CSS Framework
          </Label>
          <Select
            value={settings.cssFramework}
            onValueChange={(value) => handleChange("cssFramework", value)}
            data-testid="select-css-framework"
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select framework" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="bootstrap">Bootstrap</SelectItem>
              <SelectItem value="tailwind">Tailwind CSS</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Code Highlighting Selection */}
        <div>
          <Label className="block text-sm font-medium text-text-secondary mb-2">
            Code Highlighting
          </Label>
          <Select
            value={settings.codeHighlighting}
            onValueChange={(value) => handleChange("codeHighlighting", value)}
            data-testid="select-code-highlighting"
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select code highlighter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="prism">Prism.js</SelectItem>
              <SelectItem value="highlight">Highlight.js</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Theme Selection */}
        <div>
          <Label className="block text-sm font-medium text-text-secondary mb-2">
            Theme
          </Label>
          <Select
            value={settings.theme}
            onValueChange={(value) => handleChange("theme", value)}
            data-testid="select-theme"
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select theme" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Default</SelectItem>
              <SelectItem value="github">GitHub</SelectItem>
              <SelectItem value="minimal">Minimal</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
