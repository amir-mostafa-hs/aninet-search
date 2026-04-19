## List of Bertina search engine

#### autocomplete url:

```
https://search.bertina.ir/api/autocomplete?q=%D8%A8%D8%A7%D8%B1%D8%A7&limit=10
```

#### search url:

```
https://search.bertina.ir/search?q=%D8%A8%D8%A7%D8%B1%D8%A7%D9%86+%D9%85%DB%8C%D8%A8%D8%A7%D8%B1%D8%AF+%D8%A7%D9%85%D8%B4%D8%A8+%D8%A7%D9%85%DB%8C%D8%AF&_rsc=vusbg
```

#### CORS Check

```bash
curl -I \
-X GET \
-H "Origin: https://bealman.ir" \
-H "Content-Type: application/json" \
"https://search.bertina.ir/api/autocomplete?q=hello&limit=10"
```

#### Google Search filter

```bash
(lr:lang_fa OR cr:countryIR)
# OR
site:.ir
# OR
-site:.com
# Final
(cr:countryIR OR site:.ir OR lr:lang_fa)
```
