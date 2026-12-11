---
title: '{{ replace .File.ContentBaseName "-" " " | humanize }}'
date: '{{ time.Format "2006-01-02" .Date }}'
draft: true
---
