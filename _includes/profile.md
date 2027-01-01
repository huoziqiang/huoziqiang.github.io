{% assign lb = '{' %}{% assign rb = '}' %}{% assign d = site.data.academic -%}
<p align="center">
  <a href="https://huoziqiang.github.io/"><img src="https://raw.githubusercontent.com/huoziqiang/huoziqiang/main/assets/elevation.svg" alt="{{ d.name.en | escape }} ({{ d.name.zh | escape }}) — {{ d.university.en | escape }} · {{ d.university.zh | escape }}" width="100%"></a>
</p>

<p align="center">
  <a href="https://huoziqiang.github.io/"><strong>Academic Website</strong></a> ·
  <a href="{{ d.links.orcid | escape }}">ORCID</a> ·
  <a href="{{ d.links.dblp | escape }}">DBLP</a> ·
  <a href="{{ d.links.lab | escape }}">HEBNU-IntelliLab</a> ·
  <a href="{{ d.links.faculty | escape }}">Faculty Directory</a> ·
  <a href="https://huoziqiang.github.io/zh/" lang="zh-CN">中文主页</a>
</p>

{{ d.bio.en | escape }}

{% if selected.size > 0 -%}
## Selected Publications

{% assign has_equal = false -%}
{% for p in selected limit: 5 -%}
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
{% if has_equal %}<sup>†</sup> Equal contribution · {% endif %}[Publications and figures](https://huoziqiang.github.io/#publications) · [BibTeX](https://github.com/huoziqiang/huoziqiang/blob/main/publications.bib)
{% endif -%}
{% if d.projects.size > 0 %}
## Open-Source Projects
{% for p in d.projects %}
**[{{ p.name | escape }}]({{ p.url | escape }})**

{{ p.en | escape }}
{% if p.links.size > 0 %}
{% for item in p.links %}[{{ item.en | escape }}]({{ item.url | escape }}){% unless forloop.last %} · {% endunless %}{% endfor %}
{% endif -%}
{% endfor -%}
{% endif -%}
