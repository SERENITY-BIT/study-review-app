import urllib.request, json
api_url = 'https://api.bilibili.com/x/web-interface/view?bvid=BV18pWGzbEvh'
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    'Referer': 'https://www.bilibili.com',
    'Cookie': 'buvid3=infoc; buvid4=infoc'
}
req = urllib.request.Request(api_url, headers=headers)
with urllib.request.urlopen(req, timeout=10) as resp:
    data = json.loads(resp.read())['data']
    print('Title:', data['title'])
    print('Total pages:', data['videos'])
    for p in data['pages']:
        print(f"page={p['page']} part=\"{p['part']}\" duration={p['duration']}s")
