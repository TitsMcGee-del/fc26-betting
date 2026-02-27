
import re

with open('index.html', 'r') as f:
    content = f.read()

scripts = re.findall(r'<script>(.*?)</script>', content, re.DOTALL)

with open('temp_app.js', 'w') as f:
    for script in scripts:
        f.write(script + "\n")
