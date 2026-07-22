<div dir="rtl" align="right">

# מודול 8 — פתרון תקלות Windows

> רק מה שחייבים לדעת ולזכור. בסוף — משפטי זהב לשינון.

---

## 1. Event Viewer — היומן של המערכת 📋

- הכלי הראשון שפותחים בכל תקלה: `eventvwr.msc`.
- שלושה יומנים עיקריים: **System** (חומרה, דרייברים, שירותים), **Application** (תוכנות), **Security** (כניסות והרשאות).
- מסננים לפי **Error/Warning** ולפי שעה — לא קוראים הכול.

> 🧠 **לזכור:** תקלה בלי כיוון? קודם כול Event Viewer, מסונן לשעת האירוע.

---

## 2. Event IDs שחייבים לדעת 🔢

| Event ID | מה קרה |
|---|---|
| **4624** | כניסה מוצלחת |
| **4625** | כניסה כושלת (סיסמה שגויה?) |
| **4740** | חשבון ננעל |
| **6008** | כיבוי לא צפוי (קריסה/חשמל) |

> 🧠 **לזכור:** ‏4625 חוזר שוב ושוב ← בסוף מגיע 4740 (נעילה). כולם ביומן **Security** חוץ מ-6008 שב-System.

---

## 3. שירותים — services.msc ⚙️

- תוכנה "לא עובדת" בשרת? קודם בודקים אם השירות שלה **Running**.
- ‏Restart לשירות: קליק ימני ← Restart, או בפקודה.
- שווה לבדוק גם **Startup Type** — ‏Automatic כדי שיעלה אחרי ריסטארט.

</div>

```powershell
Get-Service Spooler          # מצב השירות
Restart-Service Spooler      # הפעלה מחדש
```

<div dir="rtl" align="right">

> 🧠 **לזכור:** מדפסות תקועות בכל הארגון = ‏Restart ל-**Print Spooler**.

---

## 4. מחשב איטי — Task Manager ו-Resource Monitor 🐢

- ‏Task Manager ‏(Ctrl+Shift+Esc) ← לשונית **Processes**, ממיינים לפי CPU / Memory / Disk.
- דיסק על 100% זמן ממושך = החשוד המרכזי באיטיות.
- ‏Resource Monitor ‏(`resmon`) — כשצריך פירוט: איזה תהליך תוקע את הדיסק או הרשת.

> 🧠 **לזכור:** קודם מזהים **מה** צווארי הבקבוק (CPU/RAM/Disk) — רק אז מטפלים.

---

## 5. קבצי מערכת פגומים — SFC ו-DISM 🛠️

- התנהגות מוזרה של Windows? מריצים שתי פקודות, בסדר הזה:

</div>

```cmd
DISM /Online /Cleanup-Image /RestoreHealth
sfc /scannow
```

<div dir="rtl" align="right">

- ‏**DISM** מתקן את "מחסן" הקבצים; ‏**SFC** מתקן מתוכו את קבצי המערכת.

> 🧠 **לזכור:** ‏DISM קודם, ‏SFC אחריו — ‏SFC משתמש במה ש-DISM תיקן.

---

## 6. Safe Mode 🩹

- אתחול מינימלי — בלי דרייברים ותוכנות צד ג'. אם ב-Safe Mode הכול תקין, הבעיה בתוכנה/דרייבר שהותקנו.
- כניסה: ‏`msconfig` ← ‏Boot ← ‏Safe boot, או Shift + Restart.

---

## 7. Windows Update תקוע 🔄

- קלאסיקה: עצירת שירות **wuauserv**, מחיקת התיקייה `C:\Windows\SoftwareDistribution`, הפעלה מחדש של השירות.
- אפשר גם דרך Settings ← ‏Troubleshoot ← ‏Windows Update.

> 🧠 **לזכור:** ‏SoftwareDistribution היא רק Cache — מותר למחוק אותה.

---

## 8. צ'ק-ליסט "המחשב איטי" — 5 צעדים 🏁

1. **ריסטארט** — פותר יותר משנדמה (ובודקים Uptime ב-Task Manager).
2. ‏**Task Manager** — מי אוכל CPU/RAM/Disk?
3. ‏**Startup** — מנטרלים תוכנות מיותרות שעולות עם המחשב.
4. **דיסק** — מקום פנוי (מתחת ל-10% = בעיה) ובריאות הדיסק.
5. **עדכונים + אנטי-וירוס** — סריקה ועדכון; אם עדיין איטי — ‏SFC/DISM.

> 🧠 **לזכור:** את הצ'ק-ליסט הזה שואלים בראיונות בתור "משתמש מתקשר שהמחשב איטי — מה תעשה?"

---

## 💬 שאלות ראיון — תשובה במשפט

<details><summary><b>1. משתמש מתלונן שהמחשב איטי — מה תעשה?</b></summary>

אשאל מתי התחיל, אבדוק Uptime וריסטארט, ואז Task Manager — מי צורך CPU/RAM/Disk — ומשם אטפל בגורם.
</details>

<details><summary><b>2. מה זה Event ID 4740?</b></summary>

חשבון ננעל (Account Lockout) — בדרך כלל אחרי סדרת 4625 (כניסות כושלות).
</details>

<details><summary><b>3. איך תבדוק למה השרת קרס בלילה?</b></summary>

‏Event Viewer ← יומן System סביב שעת הקריסה — מחפשים 6008 (כיבוי לא צפוי) ושגיאות Critical לפניו.
</details>

<details><summary><b>4. מה ההבדל בין SFC ל-DISM?</b></summary>

‏SFC מתקן קבצי מערכת מתוך המחסן המקומי; ‏DISM מתקן את המחסן עצמו — לכן מריצים DISM קודם.
</details>

<details><summary><b>5. המדפסות בכל הארגון לא מדפיסות. מה הצעד הראשון?</b></summary>

‏Restart לשירות Print Spooler בשרת ההדפסה, ואם צריך — ניקוי תור ההדפסה.
</details>

<details><summary><b>6. מתי תשתמש ב-Safe Mode?</b></summary>

כשהמחשב לא עולה או לא יציב — אם ב-Safe Mode תקין, האשם הוא דרייבר או תוכנה שהותקנו לאחרונה.
</details>

<details><summary><b>7. Windows Update תקוע על אחוז מסוים שעות. מה עושים?</b></summary>

עוצרים את שירות wuauserv, מוחקים את SoftwareDistribution, מפעילים מחדש ומנסים שוב.
</details>

<details><summary><b>8. איפה תראה ניסיונות כניסה כושלים לשרת?</b></summary>

‏Event Viewer ← יומן Security ← ‏Event ID 4625.
</details>

---

## ❌ 5 טעויות שאסור לעשות

1. לפרמט/להתקין מחדש לפני שבכלל הסתכלת ב-Event Viewer.
2. לסיים תהליך מערכת ב-Task Manager בלי לדעת מה הוא.
3. להריץ SFC בלי DISM כשהמחסן עצמו פגום — ולוותר כשזה "לא עזר".
4. לנטרל את האנטי-וירוס "כדי לבדוק" ולשכוח להחזיר.
5. לא לתעד את התקלה והפתרון — התקלה הבאה תהיה זהה.

---

## 🎯 משפטי הזהב — לשנן בעל-פה

1. כל תקלה מתחילה ב-**Event Viewer**.
2. ‏**4624** נכנס · ‏**4625** נכשל · ‏**4740** ננעל · ‏**6008** כיבוי לא צפוי.
3. הרבה 4625 ← מגיע 4740.
4. שירות תקוע = ‏`Restart-Service` ב-services.msc.
5. איטיות: קודם מזהים צוואר בקבוק — ‏CPU / RAM / Disk.
6. ‏**DISM קודם, SFC אחריו.**
7. ‏Safe Mode תקין = הבעיה בדרייבר/תוכנה.
8. ‏Windows Update תקוע = למחוק את **SoftwareDistribution**.

---

✅ **סיימת?** עבור ל**אזור התרגול** 🎯 — חידון, שאלות פתוחות וכרטיסיות.

</div>
