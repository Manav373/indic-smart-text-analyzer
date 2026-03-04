from indic_transliteration import sanscript
from indic_transliteration.sanscript import SchemeMap, SCHEMES, transliterate

def transliterate_roman_to_indic(text, target_lang_code):
    """
    Transliterates Roman script (ITRANS/Harvard-Kyoto) to Indic script.
    Uses indic-transliteration library.
    target_lang_code: 'hi' (Devanagari), 'gu' (Gujarati), 'mr' (Marathi)
    """
    try:
        # Map lang codes to sanscript schemes
        lang_map = {
            'hi': sanscript.DEVANAGARI,
            'gu': sanscript.GUJARATI,
            'mr': sanscript.DEVANAGARI,
            'sa': sanscript.DEVANAGARI,
            'ne': sanscript.DEVANAGARI,
            'gom': sanscript.DEVANAGARI,
            'bho': sanscript.DEVANAGARI,
            'mai': sanscript.DEVANAGARI,
            'doi': sanscript.DEVANAGARI,
            'sd': sanscript.DEVANAGARI
        }
        
        target_scheme = lang_map.get(target_lang_code, sanscript.DEVANAGARI)
        
        # We assume input is in ITRANS or similar Roman scheme
        return transliterate(text, sanscript.ITRANS, target_scheme)
    except Exception as e:
        return f"Transliteration Error: {str(e)}"
