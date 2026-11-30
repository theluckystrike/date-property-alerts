import { PluginSettingTab, type App, type SettingDefinitionItem, type Setting } from 'obsidian';
import { sponsorUrl } from './license/index';
import { fillAccountSetting, proNoticeKind, renderProValueCard } from './license/github-obsidian';
import { isPro, PRO_UI, SPONSORS } from './pro';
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
   { name: 'Pro catalog value', visible: () => !this.host.pro || proNoticeKind(this.host.pro) === 'pitch', render: (setting: Setting) => { setting.settingEl.empty(); renderProValueCard(setting.settingEl, { pluginId: 'date-property-alerts', surface: 'settings', detail: PRO_UI.proSummary }); } },
   ...(!isPro() ? [{ name: 'Get Pro', desc: createFragment(f => { f.appendText(`${PRO_UI.proSummary} $15 one time or $5 a month. `); f.createEl('a', { text: 'Sponsor for $15', href: sponsorUrl({ ...SPONSORS, source: 'date-property-alerts' }) }); }) }] : []),
   ...(pro ? [{ name: 'GitHub account', render: (setting: Parameters<typeof fillAccountSetting>[0]) => fillAccountSetting(setting, pro, PRO_UI) }] : []),
  ];
 }
}
