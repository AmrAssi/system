<div dir="rtl" align="right">

# מודול 12 — Hyper-V

> רק מה שחייבים לדעת ולזכור. בסוף — משפטי זהב לשינון.

---

## 1. מה זה Hyper-V? 🪟

- ה-Hypervisor של מיקרוסופט — **מובנה ב-Windows Server** ‏(Role) ובחינם.
- למרות שמתקינים אותו "מעל" Windows — הוא **Type 1**: אחרי ההתקנה ה-Hypervisor רץ ישירות על החומרה.
- ניהול: ‏Hyper-V Manager, ‏PowerShell, ובגדול — ‏SCVMM.

> 🧠 **לזכור:** ‏Hyper-V = ‏Type 1 מובנה ב-Windows Server. לא צריך רישיון נפרד.

---

## 2. Gen1 מול Gen2 🧬

| | ‏Gen1 | ‏Gen2 |
|---|---|---|
| אתחול | ‏BIOS ‏(Legacy) | ‏**UEFI** + ‏Secure Boot |
| דיסק | ‏IDE/SCSI | ‏SCSI בלבד |
| בשביל מה | מערכות ישנות/32-ביט | כל דבר מודרני — **ברירת המחדל** |

> 🧠 **לזכור:** ‏VM חדש = תמיד Gen2, אלא אם ה-OS ממש עתיק.

---

## 3. VHD מול VHDX 💾

- **VHD** — פורמט ישן, עד 2TB.
- **VHDX** — הפורמט המודרני: עד **64TB**, עמיד יותר להפסקות חשמל, ביצועים טובים יותר.
- ‏Dynamic ‏(גדל לפי צורך) או Fixed ‏(מוקצה מראש).

> 🧠 **לזכור:** תמיד VHDX. ‏VHD רק לתאימות אחורה.

---

## 4. Checkpoints — לא גיבוי! 📸

- המקבילה ל-Snapshot של VMware — תמונת מצב לחזרה מהירה.
- **Standard** — כולל גם את ה-RAM (מצב "מוקפא"). טוב לטסטים.
- **Production** — משתמש ב-VSS בתוך ה-VM, עקבי לאפליקציות (SQL, ‏AD) — **ברירת המחדל**.
- כמו ב-VMware: ‏**Checkpoint אינו גיבוי** ואסור להשאיר אותו לאורך זמן.

> 🧠 **לזכור:** על DC ושרתי DB — רק Production Checkpoint, ורק לזמן קצר.

---

## 5. Virtual Switch — שלושה סוגים 🔌

| סוג | מי מדבר עם מי |
|---|---|
| **External** | ‏VMs ↔ הרשת הפיזית ‏(הנפוץ ביותר) |
| **Internal** | ‏VMs ↔ ה-Host בלבד, בלי רשת חיצונית |
| **Private** | ‏VMs ↔ ‏VMs בלבד — אפילו לא ה-Host |

> 🧠 **לזכור:** ‏External = לעולם. ‏Internal = גם ל-Host. ‏Private = רק בינם לבין עצמם.

---

## 6. Dynamic Memory 🧠

- ה-Host מקצה ל-VM זיכרון **לפי הצורך בפועל**, בין מינימום למקסימום שהגדרת.
- חוסך RAM ומאפשר צפיפות גבוהה — אבל לא לכל דבר (SQL אוהב זיכרון קבוע).

> 🧠 **לזכור:** ‏Dynamic Memory = גמישות, אבל שרתי DB מקבלים Static.

---

## 7. Live Migration 🚚

- העברת VM פועל מ-Host ל-Host **בלי Downtime** — המקבילה ל-vMotion.
- דורש Cluster ‏(או לפחות הגדרת אימות בין ה-Hosts) ורשת מהירה.

> 🧠 **לזכור:** ‏Live Migration = ‏vMotion של מיקרוסופט.

---

## 8. Hyper-V מול VMware — מילון מהיר 🗺️

| ‏VMware | ‏Hyper-V |
|---|---|
| ‏ESXi | ‏Hyper-V Role |
| ‏vCenter | ‏SCVMM |
| ‏Snapshot | ‏Checkpoint |
| ‏vMotion | ‏Live Migration |
| ‏VMDK | ‏VHDX |
| ‏HA + DRS | ‏Failover Cluster |

> 🧠 **לזכור:** הטבלה הזאת שווה זהב בראיון — אותם רעיונות, שמות אחרים.

---

## 🧪 מעבדה קצרה — PowerShell בסיסי

</div>

```powershell
# רשימת כל ה-VMs ומצבם
Get-VM

# הפעלה ועצירה
Start-VM -Name "DC01"
Stop-VM -Name "DC01"

# יצירת VM חדש (Gen2 עם דיסק VHDX)
New-VM -Name "TEST01" -Generation 2 -MemoryStartupBytes 2GB `
  -NewVHDPath "D:\VMs\TEST01.vhdx" -NewVHDSizeBytes 60GB
```

<div dir="rtl" align="right">

---

## 💬 שאלות ראיון — תשובה במשפט

<details><summary><b>1. האם Hyper-V הוא Type 1 או Type 2?</b></summary>

‏Type 1 — אחרי התקנת ה-Role, ה-Hypervisor רץ ישירות על החומרה וה-Windows עצמו הופך ל-VM ניהולי.
</details>

<details><summary><b>2. מה ההבדל בין Gen1 ל-Gen2?</b></summary>

‏Gen1 = ‏BIOS ישן לתאימות; ‏Gen2 = ‏UEFI + ‏Secure Boot — ברירת המחדל לכל OS מודרני.
</details>

<details><summary><b>3. מה ההבדל בין VHD ל-VHDX?</b></summary>

‏VHDX הוא הפורמט המודרני: עד 64TB, עמיד יותר לקריסות ומהיר יותר. ‏VHD מוגבל ל-2TB.
</details>

<details><summary><b>4. מה ההבדל בין Standard ל-Production Checkpoint?</b></summary>

‏Standard מקפיא הכול כולל RAM; ‏Production משתמש ב-VSS ועקבי לאפליקציות — הבחירה לשרתי פרודקשן.
</details>

<details><summary><b>5. מנה את שלושת סוגי ה-Virtual Switch.</b></summary>

‏External ‏(לרשת הפיזית), ‏Internal ‏(VMs + ה-Host), ‏Private ‏(רק VMs בינם לבין עצמם).
</details>

<details><summary><b>6. מה המקבילה של vMotion ב-Hyper-V?</b></summary>

‏Live Migration — העברת VM פועל בין Hosts ללא Downtime.
</details>

<details><summary><b>7. איך תראה את כל ה-VMs ב-PowerShell?</b></summary>

‏`Get-VM` — ולהפעלה `Start-VM -Name`.
</details>

<details><summary><b>8. האם Checkpoint מחליף גיבוי?</b></summary>

לא — הוא יושב על אותו אחסון עם ה-VM. גיבוי אמיתי נשמר במערכת נפרדת.
</details>

---

## ❌ 5 טעויות שאסור לעשות

1. להתייחס ל-Checkpoint כגיבוי או להשאיר אותו שבועות.
2. ‏Standard Checkpoint על DC או SQL — רק Production.
3. ליצור VM חדש כ-Gen1 בלי סיבה.
4. ‏Dynamic Memory על שרת SQL — לתת Static.
5. לבחור Private Switch ולתהות למה אין ל-VM אינטרנט.

---

## 🎯 משפטי הזהב — לשנן בעל-פה

1. ‏Hyper-V = ‏**Type 1 מובנה ב-Windows Server**.
2. ‏VM חדש = ‏**Gen2** ‏(UEFI + ‏Secure Boot).
3. תמיד **VHDX** — עד 64TB ועמיד לקריסות.
4. ‏Checkpoint: ‏**Production לפרודקשן**, ולעולם לא גיבוי.
5. ‏Switch: ‏**External / Internal / Private** — לעולם / גם ל-Host / רק בינם.
6. ‏**Live Migration** = ‏vMotion. ‏**SCVMM** = ‏vCenter. ‏**VHDX** = ‏VMDK.
7. ‏Dynamic Memory = חיסכון, אבל DB מקבל Static.
8. ‏`Get-VM`, ‏`Start-VM`, ‏`New-VM` — שלוש הפקודות שחייבים.

---

✅ **סיימת?** עבור ל**אזור התרגול** 🎯 — חידון, שאלות פתוחות וכרטיסיות.

</div>
