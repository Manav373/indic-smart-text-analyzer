import nltk
from nltk.tokenize import sent_tokenize
from collections import Counter

def summarize_text(text, num_sentences=2):
    """Extractive summarization based on word frequency."""
    if not text or len(text.strip()) == 0:
        return ""

    sentences = sent_tokenize(text)
    if len(sentences) <= num_sentences:
        return text

    # Word frequency
    words = nltk.word_tokenize(text.lower())
    freq_dict = Counter(words)
    
    # Simple scoring: sum of frequencies of words in a sentence
    sentence_scores = {}
    for i, sentence in enumerate(sentences):
        sentence_score = 0
        for word in nltk.word_tokenize(sentence.lower()):
            if word in freq_dict:
                sentence_score += freq_dict[word]
        sentence_scores[i] = sentence_score

    # Pick top sentences
    top_sentence_indices = sorted(sentence_scores, key=sentence_scores.get, reverse=True)[:num_sentences]
    summary = [sentences[i] for i in sorted(top_sentence_indices)]
    
    return " ".join(summary)
