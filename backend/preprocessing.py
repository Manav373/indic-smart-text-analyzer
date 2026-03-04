import re
import string
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from langdetect import detect, DetectorFactory

# To ensure consistent results in language detection
DetectorFactory.seed = 0

# Download necessary NLTK data
def download_nltk_resources():
    resources = ['punkt', 'punkt_tab', 'stopwords', 'vader_lexicon']
    for res in resources:
        try:
            if res == 'vader_lexicon':
                nltk.data.find('sentiment/vader_lexicon.zip')
            elif res == 'punkt_tab':
                nltk.data.find('tokenizers/punkt_tab')
            else:
                nltk.data.find(res)
        except LookupError:
            nltk.download(res)

download_nltk_resources()

def detect_language(text):
    """Detects the language of the input text."""
    try:
        lang_code = detect(text)
        lang_map = {
            'en': 'English',
            'hi': 'Hindi',
            'gu': 'Gujarati',
            'mr': 'Marathi',
            'sa': 'Sanskrit',
            'ne': 'Nepali',
            'gom': 'Konkani',
            'bho': 'Bhojpuri',
            'mai': 'Maithili',
            'doi': 'Dogri',
            'sd': 'Sindhi'
        }
        return lang_map.get(lang_code, f"Unknown ({lang_code})")
    except Exception:
        return "Unknown"

def preprocess_text(text, lang='English'):
    """Performs text cleaning, tokenization, and stopword removal."""
    # 1. Lowercasing (primarily for English)
    text = text.lower()
    
    # 2. Remove punctuation
    text = text.translate(str.maketrans('', '', string.punctuation))
    text = re.sub(r'\d+', '', text) # Remove digits
    
    # 3. Tokenization
    tokens = word_tokenize(text)
    
    # 4. Stopword removal
    try:
        if lang == 'English':
            stop_words = set(stopwords.words('english'))
        else:
            lang_lower = lang.lower()
            if lang_lower in stopwords.fileids():
                stop_words = set(stopwords.words(lang_lower))
            else:
                stop_words = set() 
    except Exception:
        stop_words = set()
        
    filtered_tokens = [w for w in tokens if not w in stop_words and len(w) > 1]
    
    return filtered_tokens, " ".join(filtered_tokens)
