{% assign lb = '{' %}{% assign rb = '}' %}{% assign d = site.data.academic -%}
<p align="center">
  <a href="https://huoziqiang.github.io/"><img src="https://raw.githubusercontent.com/huoziqiang/huoziqiang/main/assets/elevation.svg" alt="{{ d.name.zh | escape }} · {{ d.name.en | escape }} — {{ d.university.zh | escape }} · {{ d.university.en | escape }}" width="100%"></a>
</p>

<p align="center">
  <a href="https://huoziqiang.github.io/"><strong>学术主页</strong></a> ·
  <a href="{{ d.links.orcid | escape }}">ORCID</a> ·
  <a href="{{ d.links.dblp | escape }}">DBLP</a> ·
  <a href="{{ d.links.lab | escape }}">HEBNU-IntelliLab</a> ·
  <a href="{{ d.links.faculty | escape }}">教师名录</a>
</p>

{{ d.bio.zh | escape }}{{ d.research.zh | escape }}

{{ d.bio.en | escape }} {{ d.research.en | escape }}

{% if d.publications.size > 0 -%}
## 代表论文 · Selected Publications

{% assign has_equal = false -%}
{% for p in d.publications limit: 5 -%}
{% assign link = p.url -%}
{% if p.doi and p.doi != empty -%}
  {% assign link = p.doi | prepend: 'https://doi.org/' -%}
{% endif -%}
{% assign equal = p.equal | default: 0 | plus: 0 -%}
{% if equal > 0 %}{% assign has_equal = true %}{% endif -%}
**[{{ p.title | remove: lb | remove: rb | escape }}]({{ link | escape }})**<br>
{% for author in p.authors -%}
  {% assign name = author | split: ', ' | reverse | join: ' ' -%}
  {% if name == d.name.en %}**{{ name | escape }}**{% else %}{{ name | escape }}{% endif -%}
  {% if forloop.index <= equal %}<sup>†</sup>{% endif -%}
  {% unless forloop.last %}, {% endunless -%}
{% endfor %}<br>
*{{ p.short | default: p.journal | escape }}*{% if p.volume %} {{ p.volume | escape }}{% endif %}{% if p.pages %}, {{ p.pages | replace: '--', '–' | replace: '-', '–' | escape }}{% endif %} ({{ p.year }})

{% endfor -%}
{% if has_equal %}<sup>†</sup> 共同第一作者 · Equal contribution　 {% endif %}[全部论文](https://huoziqiang.github.io/#publications) · [BibTeX 引用](https://github.com/huoziqiang/huoziqiang/blob/main/publications.bib)
{% endif -%}
{% if d.projects.size > 0 %}
## 研究代码 · Research Code
{% for p in d.projects %}
**[{{ p.name | escape }}]({{ p.url | escape }})**

{{ p.zh | escape }}
{% if p.links.size > 0 %}
{% for item in p.links %}[{{ item.zh | escape }}]({{ item.url | escape }}){% unless forloop.last %} · {% endunless %}{% endfor %}
{% endif -%}
{% endfor -%}
{% endif -%}
