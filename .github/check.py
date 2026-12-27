from lxml import html,etree
from pathlib import Path
import json,base64,hashlib,re
d=Path('.')
pages=[d/n for n in 'index.html legal.html complaints.html cookies.html copyright.html privacy.html refunds.html terms.html'.split()]
assert len(pages)==8
assert len(etree.parse(str(d/'sitemap.xml')).getroot())==8
for f in pages:
 dom=html.parse(str(f))
 assert len(dom.xpath('//h1'))==1 and len(dom.xpath('//meta[@name="description"]'))==1
 assert len(dom.xpath('//div[@class="legalbar"]/a'))==7
 for v in dom.xpath('//@src|//link[@rel="stylesheet"]/@href|//a/@href'):
  if ':' in v:continue
  if v.startswith('#'):assert dom.xpath('//*[@id=$id]',id=v[1:]),v
  else:assert (d/v.split('#')[0]).exists(),v
 for im in dom.xpath('//img'):assert im.get('alt')
 assert not dom.xpath('//script[not(@src) and not(@type="application/ld+json")]')
 assert not re.search('(?:sk-[A-Za-z0-9_-]{25,}|AKIA[A-Z0-9]{16}|ghp_[A-Za-z0-9]{30,}|PRIVATE KEY-----)',f.read_text())
print('All eight pages verified')
print(json.loads(html.parse('index.html').xpath('//script[@type="application/ld+json"]/text()')[0])['name'])

urls=set(etree.parse(str(d/'sitemap.xml')).xpath('//*[local-name()="loc"]/text()'))
assert urls=={'https://oddframe.runs-on.dev/'+('' if f.stem=='index' else f.name) for f in pages}
for key in ['//title/text()','//meta[@name="description"]/@content','//link[@rel="canonical"]/@href']:
 assert len({html.parse(str(f)).xpath(key)[0] for f in pages})==len(pages)
for f in pages:
 doc=html.parse(str(f))
 assert doc.xpath('//main') and doc.xpath('//footer//a[@href="legal.html"]')
 assert doc.xpath('//meta[@http-equiv="Content-Security-Policy"]')
 for src in doc.xpath('//@data-src|//link[@rel="icon"]/@href'): assert (d/src).is_file()
for f in d.glob('*.js'):
 assert 'document.cookie' not in f.read_text()
print('Sitemap, metadata, assets and policy navigation passed')
