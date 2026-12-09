import { initSAPIPro, translator, type languages } from "sapi-pro";
import { installLangTextResolver } from "sapi-pro/Translate";
import { lang, sorterInfo } from "./constants";
import "./sorter/index";
import "./tables/index";

// 启用的语言（与 lang.ts 中 defineLangTree 提供的语言保持一致）
const enabledLanguages: languages[] = [
	"zh_CN",
	"zh_TW",
	"en_US",
	"ja_JP",
	"fr_FR",
	"pt_BR",
	"ko_KR",
	"es_ES",
];

// 初始化
initSAPIPro(sorterInfo);
translator.setEnabledLanguages(enabledLanguages);
translator.setFallBack(lang);
// 0.4.5 起 Form 不再隐式接入 translator，必须显式接线，LangText 才会按玩家语言翻译
installLangTextResolver();
