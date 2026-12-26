import math
import re
from collections import Counter
from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
WORD_RE = re.compile(r"[a-z0-9]+(?:['’-][a-z0-9]+)*")
STOP_WORDS = set("""
a about above after again against all am an and any are as at be because been before
being below between both but by can could did do does doing down during each few for
from further had has have having he her here hers herself him himself his how i if in
into is it its itself just me more most my myself no nor not now of off on once only or
other our ours ourselves out over own same she should so some such than that the their
theirs them themselves then there these they this those through to too under until up
very was we were what when where which while who whom why will with would you your yours
yourself yourselves
""".split())

def extract_words(text: str) -> list[str]:
    return WORD_RE.findall(text.lower())

def analyze_text(text: str, filter_stopwords: bool) -> dict:
    # word counts
    words = extract_words(text)
    total_words = len(words)  

    # unique words
    freq_map = Counter(words)
    total_unique = len(freq_map)
    unique_in_order = []
    seen = set()
    for word in words:
        if word not in seen:
            seen.add(word)
            unique_in_order.append(word)

    # count characters
    total_chars = len(text)
    chars_no_space = sum(1 for c in text if not c.isspace())

    # count lines
    total_lines = len(text.splitlines()) if text else 0

    # count vowels
    total_vowels = len(re.findall(r'[aeiou]', text, re.IGNORECASE))

    # count sentences
    sentence_matches = re.findall(r'[^.!?]+[.!?]+', text)
    if sentence_matches:
        total_sentences = len([s for s in sentence_matches if s.strip()])
    elif text.strip():
        total_sentences = 1
    else:
        total_sentences = 0

    # count spaces
    total_spaces = text.count(' ')

    # reading time
    if total_words == 0:
        reading_time = {'value': 0, 'unit': 's'}
    else:
        minutes = total_words / 200
        if minutes < 1:
            secs = max(1, round(minutes * 60))
            reading_time = {'value': secs, 'unit': 's'}
        else:
            reading_time = {'value': math.ceil(minutes), 'unit': 'm'}
    
    # frequent words
    freq_copy = dict(freq_map)
    if filter_stopwords:
        for word in STOP_WORDS:
            freq_copy.pop(word, None)

    top_words = sorted(freq_copy.items(), key=lambda x: x[1], reverse=True)[:8]
    frequent = []
    for word, count in top_words:
        share = round((count / total_words) * 100, 1) if total_words > 0 else 0
        frequent.append({
            'word':  word,
            'count': count,
            'share': share,
        })

    return {
        'words': total_words,
        'unique': total_unique,
        'unique_words': unique_in_order,
        'chars':          total_chars,
        'chars_no_space': chars_no_space,
        'lines':          total_lines,
        'vowels':         total_vowels,
        'sentences':      total_sentences,
        'spaces':         total_spaces,
        'reading_time':   reading_time,
        'frequent':       frequent,
    }

# routes
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.get_json()
    text = data.get('text', '')
    filter_stopwords = data.get('filter_stopwords', True)
    result = analyze_text(text, filter_stopwords)
    return jsonify(result)

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000)