from deep_translator import GoogleTranslator

def translate_text(text, target_lang_code):
    """
    Translates text to the target language using Google Translator.
    target_lang_code: 'hi', 'gu', 'mr'
    """
    try:
        # Map simple codes to deep-translator supported codes if necessary
        # Usually 'hi', 'gu', 'mr' work directly for Google Translator
        translated = GoogleTranslator(source='auto', target=target_lang_code).translate(text)
        return translated
    except Exception as e:
        return f"Translation Error: {str(e)}"
