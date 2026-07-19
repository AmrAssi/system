<div dir="rtl" align="right">

# 🎓 SysAdmin Course — הקורס המלא בעברית

אתר קורס מלא להכנה לראיון **System Administrator**: תיאוריה, מעבדות, שאלות ראיון עם תשובות,
תרחישי Troubleshooting וחידונים — מודול אחר מודול, בעברית מלאה (RTL).

## 🌐 צפייה באתר

**https://amrassi.github.io/sysadmin-course/**

(או מקומית: פשוט להריץ שרת סטטי בתיקייה — ‏`python -m http.server` — ולפתוח בדפדפן.)

## 📚 תוכן

22 מודולים — מ-Windows Server ו-Active Directory ועד FortiGate, ‏Linux, ‏M365 והכנה ל-300+ שאלות ראיון.
תוכן המודולים ב-Markdown תחת [`course/`](course/), מוצג באתר עם דיאגרמות Mermaid ותשובות נפתחות.

## 🛠️ מבנה

```
index.html        האתר (SPA קטן ב-vanilla JS)
assets/style.css  עיצוב RTL + מצב כהה/בהיר
assets/app.js     ניתוב, רינדור Markdown (marked) ודיאגרמות (mermaid)
course/*.md       תוכן המודולים
```

הוספת מודול = הוספת קובץ `.md` ל-`course/` + שורה במערך `MODULES` ב-`app.js`.

## פרויקט אח

[sysadmin-prep](https://github.com/AmrAssi/sysadmin-prep) — אפליקציית כרטיסיות, קוויזים ומבחן מדומה.

</div>
