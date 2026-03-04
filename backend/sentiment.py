from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

# Simple Hindi Sentiment Dictionary (Example)
HINDI_POSITIVE = ["अच्छा", "सुंदर", "बेहतरीन", "शानदार", "खुश", "बधाई", "प्यार", "सफल", "धन्यवाद", "महान"]
HINDI_NEGATIVE = ["बुरा", "खराब", "दुखी", "नफरत", "असफल", "बेकार", "कठिन", "गंदा", "रोना", "गुस्सा"]

def get_sentiment(text, lang='English'):
    """Performs sentiment analysis based on the language."""
    if lang == 'English':
        analyzer = SentimentIntensityAnalyzer()
        vs = analyzer.polarity_scores(text)
        compound = vs['compound']
        
        if compound >= 0.05:
            return "Positive", compound
        elif compound <= -0.05:
            return "Negative", compound
        else:
            return "Neutral", compound
    elif lang == 'Hindi':
        # Simple dictionary-based sentiment for Hindi
        tokens = text.split()
        pos_count = sum(1 for word in tokens if word in HINDI_POSITIVE)
        neg_count = sum(1 for word in tokens if word in HINDI_NEGATIVE)
        
        score = (pos_count - neg_count)
        if score > 0:
            return "Positive", score
        elif score < 0:
            return "Negative", score
        else:
            return "Neutral", 0
    else:
        return "Not Supported for this language", 0
