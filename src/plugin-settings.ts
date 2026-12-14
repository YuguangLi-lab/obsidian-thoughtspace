import {cleanInterfacePalette,cleanInterfaceMode} from './interface-palettes';
import {cleanBoardCreationPreferences,type BoardCreationPreferences} from './board-creation';
import {cleanPendingBoardReferences,type PendingBoardReference} from './pending-board-references';
import {cleanPaperPreferences} from './paper-appearance';
import {cleanBackgroundImagePreferences} from './background-image';
import {cleanLayoutPresets,type LayoutPreset} from './layout-presets';
import {cleanDatabasePreferences,type DatabasePreferences} from './database-custom';
import {cleanHubPreferences,type HubPreferences} from './space-hub';
import {cleanBoardPreferences,type BoardPreferences} from './board-experience';
import {defaultFilingSettings,validateFolders,type FilingSettings} from './filing';
import {defaultAppearance,type AppearanceSettings} from './workspace';
import {cleanFavorites} from './navigation';
import {isOneOf,isRecord} from './value-guards';
import type {SettingsLanguagePreference} from './settings-preferences';
import {cleanLocalRelationsPreferences,type LocalRelationsPreferences} from './local-relations-state';
import {cleanChoiceField,type ChoiceField} from './choice-field';
import {firstSessionDismissed} from './first-session';
import {cleanCollectionBackground} from './collection-background';
import type {BoardBackground} from './board-background';

export type ThoughtSpacePreferences=FilingSettings&AppearanceSettings&BoardPreferences&{
 settingsLanguage:SettingsLanguagePreference;boardCreation:BoardCreationPreferences;
 localRelations:LocalRelationsPreferences;
 collectionBackground:BoardBackground;
 layoutPresets:LayoutPreset[];imageHostEnabled?:boolean;database:DatabasePreferences;hub:HubPreferences;favoriteBoards:string[];
 notePaneLeafId?:string;noteMarkdownToolbar?:boolean;boardSearchEnabled?:boolean;compactDuplicateCardTitles:boolean;
 pendingBoardReferences?:PendingBoardReference[];
 nativeBookmarksMigrated?:boolean;pendingBookmarkChanges?:Record<string,boolean>;
 firstSessionDismissed:boolean;choiceField:ChoiceField;
};
/** Persisted plugin data is untrusted JSON, including after sync or manual editing. */
export function cleanPluginSettings(raw:unknown):ThoughtSpacePreferences {
 const saved=isRecord(raw)?raw:{};
 const out:ThoughtSpacePreferences={...defaultFilingSettings,...defaultAppearance,...cleanBoardPreferences(saved),...cleanPaperPreferences(saved),...cleanBackgroundImagePreferences(saved),
  localRelations:cleanLocalRelationsPreferences(saved.localRelations),boardCreation:cleanBoardCreationPreferences(saved.boardCreation),
  collectionBackground:cleanCollectionBackground(saved.collectionBackground),
  settingsLanguage:isOneOf(saved.settingsLanguage,['auto','zh-CN','en'])?saved.settingsLanguage:'auto',compactDuplicateCardTitles:saved.compactDuplicateCardTitles!==false,firstSessionDismissed:firstSessionDismissed(saved.firstSessionDismissed),choiceField:cleanChoiceField(saved.choiceField),
  layoutPresets:cleanLayoutPresets(saved.layoutPresets),database:cleanDatabasePreferences(saved.database),hub:cleanHubPreferences(saved.hub),favoriteBoards:cleanFavorites(saved.favoriteBoards)};
 try{Object.assign(out,validateFolders(typeof saved.cardFolder==='string'?saved.cardFolder:out.cardFolder,typeof saved.journalFolder==='string'?saved.journalFolder:out.journalFolder));}catch{/* Invalid folders never redirect automatic filing outside the configured vault paths. */}
 for(const key of ['autoFileCards','cleanupEmptyFolders','showMinimap','pineAppearance','glassEffects','imageHostEnabled','noteMarkdownToolbar','boardSearchEnabled','nativeBookmarksMigrated'] as const)if(typeof saved[key]==='boolean')out[key]=saved[key];
 // Older appearance selections migrate without changing authored canvas settings.
 out.interfaceStyle='paper';out.interfacePalette=cleanInterfacePalette(saved.interfacePalette);out.interfaceMode=cleanInterfaceMode(saved.interfaceMode);
 if(isOneOf(saved.surfaceStyle,['soft','paper']))out.surfaceStyle=saved.surfaceStyle;
 if(isOneOf(saved.readingSize,[14,16,18,20]))out.readingSize=saved.readingSize;
 if(isOneOf(saved.readingWidth,['standard','wide']))out.readingWidth=saved.readingWidth;
 if(isOneOf(saved.accent,['forest','blue','amber','rose','palette']))out.accent=saved.accent;
 if(isOneOf(saved.density,['comfortable','compact']))out.density=saved.density;
 if(isOneOf(saved.canvasBackground,['dots','grid','plain','paper','image']))out.canvasBackground=saved.canvasBackground;
 if(typeof saved.notePaneLeafId==='string')out.notePaneLeafId=saved.notePaneLeafId;
 if(isRecord(saved.pendingBookmarkChanges))out.pendingBookmarkChanges=Object.fromEntries(Object.entries(saved.pendingBookmarkChanges).filter((entry):entry is [string,boolean]=>typeof entry[1]==='boolean'));
 if(saved.pendingBoardReferences!==undefined)out.pendingBoardReferences=cleanPendingBoardReferences(saved.pendingBoardReferences);
 return out;
}
