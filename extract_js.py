
import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Extract content between <script> tags
# We only care about the main script block at the end, not the library imports in head
# The main script is the last one
scripts = re.findall(r'<script>(.*?)</script>', content, re.DOTALL)
if scripts:
    main_script = scripts[-1]
    with open('temp_app.js', 'w', encoding='utf-8') as f:
        f.write(main_script)
    print("Extracted JS to temp_app.js")
else:
    print("No script tags found")
