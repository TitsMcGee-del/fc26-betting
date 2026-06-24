import re

with open('index.html', 'r') as f:
    content = f.read()

start_idx = content.find('function renderBracketView')
if start_idx != -1:
    end_idx = content.find('function renderAdminUserList')
    print(content[start_idx:end_idx])
else:
    print("Function not found")
