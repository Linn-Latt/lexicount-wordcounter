import math
import re
from collections import Counter
from flask import Flask, jsonify, request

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

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.get_json() 
    text = data.get('text', '')
    words = extract_words(text)
    total_words = len(words)  
    return jsonify({
        'words': total_words
    })

if __name__ == '__main__':
    app.run(debug=True)