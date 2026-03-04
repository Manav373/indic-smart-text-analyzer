from sklearn.feature_extraction.text import TfidfVectorizer

def extract_keywords(text, top_n=5):
    """Extracts keywords using TF-IDF."""
    if not text or len(text.strip()) == 0:
        return []
        
    try:
        # For a single document, TF-IDF isn't perfectly ideal as usually it needs a corpus,
        # but TfidfVectorizer on a single doc acts like a normalized word count.
        vectorizer = TfidfVectorizer(stop_words='english')
        tfidf_matrix = vectorizer.fit_transform([text])
        
        feature_names = vectorizer.get_feature_names_out()
        scores = tfidf_matrix.toarray()[0]
        
        # Sort by scores
        keyword_scores = zip(feature_names, scores)
        sorted_keywords = sorted(keyword_scores, key=lambda x: x[1], reverse=True)
        
        return [kw[0] for kw in sorted_keywords[:top_n]]
    except Exception:
        # Fallback to simple split if TF-IDF fails (e.g., too few words)
        words = text.split()
        return list(set(words))[:top_n]
