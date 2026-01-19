import { defaultLanguage } from '../constants'
import allTranslateTexts from '../languages'

export class Translation {
  constructor(language = defaultLanguage) {
    this.language = language
    this.texts = allTranslateTexts[language].translation
  }

  getText(key) {
    const text = this.texts[key]
    return text || key
  }
}
