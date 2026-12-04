import { PluginSettingTab, type App, type SettingDefinitionItem, type Setting } from 'obsidian';
import { fillAccountSetting, fillGetProSetting, proNoticeKind, renderProValueCard } from './license/github-obsidian';
import { PRO_UI } from './pro';
import type DatePropertyAlertsPlugin from './main';
import { helloSettingItems } from './hello/settings';

export class AlertSettingTab extends PluginSettingTab {
 constructor(app: App, private readonly host: DatePropertyAlertsPlugin) { super(app, host); }
 getSettingDefinitions(): SettingDefinitionItem[] {
 	// The product rows, then the "More from NoteMods" card (packages/hello).
 	return [...this.productSettingDefinitions(), ...helloSettingItems()];
 }

 productSettingDefinitions(): SettingDefinitionItem[] {
  const pro = this.host.pro;
  return [
   { name: 'Alert sources', desc: 'In a base, add an Alerts view and select a note date property. Keep that view or embed open. Notices work while Obsidian is running on desktop or mobile; there are no system push notifications.' },
   {
    name: 'Pro catalog value',
    visible: () => !this.host.pro || proNoticeKind(this.host.pro) === 'pitch',
    render: (setting: Setting) => {
     setting.settingEl.empty();
     renderProValueCard(setting.settingEl, {
      pluginId: 'date-property-alerts',
      surface: 'settings',
      detail: PRO_UI.proSummary,
      proFeatures: [
       'Snooze due alerts for 1 hour or 1 day without editing note properties.',
       'Set custom snooze lengths from 1 to 10,080 minutes.',
       'Store local wake times and re-alert automatically when the source is open.',
      ],
     });
    },
   },
   ...(pro ? [{ name: 'Get pro', render: (setting: Setting) => fillGetProSetting(setting, pro, PRO_UI) }] : []),
   ...(pro ? [{ name: 'GitHub account', render: (setting: Parameters<typeof fillAccountSetting>[0]) => fillAccountSetting(setting, pro, PRO_UI) }] : []),
  ];
 }
}
