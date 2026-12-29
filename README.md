<div align="center">

# 🛒 ShopCloud: SQA Testing Project

**Manual and automation testing of a multi-role e-commerce, POS and ERP-style platform**

![Manual Testing](https://img.shields.io/badge/Testing-Manual-1F4E78?style=for-the-badge)
![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

SQA job task for **Borno Code** · Tested by **Badruddoza Dhrubo**

[📋 Test Cases](#-deliverables) · [🐞 Bug Report](#-deliverables) · [🤖 Automation](#-automation-coverage) · [🚀 Quick Start](#-quick-start)

</div>

---

## 📦 Deliverables

| Document | Link |
|---|---|
| 📋 Test Cases (Google Sheet) | [Open test cases](https://docs.google.com/spreadsheets/d/1ojU_rX-EVvOKWTDX_BuarZf16NZ5yhx4TiRGDVX1OZ0/edit?usp=drive_link) |
| 🐞 Bug Report | [Open bug report](https://docs.google.com/spreadsheets/d/1HT-OwXOPajzKOcq-9ETQuFfb88kLR2JMfJAxgbqzIkw/edit?usp=drive_link) |

> Cases marked **Not Run** were not executed.

## 👥 Roles Under Test

| Role | Focus area |
|---|---|
| 🌐 Platform Owner | Shops, users, platform access |
| 🏪 Shop Owner | Catalog, money, HR, team, store settings |
| 🧑‍💼 Manager | Catalog, sales, permission limits |
| 💳 Cashier | POS, payment, returns, orders |
| 📦 Warehouse | Inventory, transfers, purchases |

## 🔍 Testing Approach

```mermaid
flowchart LR
    A[Explore roles] --> B[Design test cases]
    B --> C[Manual execution]
    B --> D[Playwright automation]
    C --> E[Bug report]
    D --> E
```

**Areas:** Functional · Access control · Input validation · UI/UX · Consistency · Basic security · Missing features

## 🤖 Automation Coverage

| Check | What it verifies |
|---|---|
| 🔐 Login | Valid login and wrong password |
| ↩️ Logout | Back button does not reopen the panel |
| 🧭 Menus | Sidebar pages load without errors |
| 🚧 URL access | Captures `/platform` and `/client` for manual review |
| 📱 Mobile | No sideways scroll at 360px |
| 👤 Guest | Panel URLs require login |

> ⚠️ A passing URL access test only means the screenshot was captured. Review it before judging access.

## ✅ Results

| Run | Browser | Passed | Failed |
|---|---|:---:|:---:|
| All Roles | Microsoft Edge | 6 | 0 |
| All Roles | Chrome | 6 | 0 |

## 🚀 Quick Start

```bash
npm install
npx playwright install chromium
```

Create a `.env` file in the project root:

```env
LOGIN_URL=
PLATFORM_EMAIL=
PLATFORM_PASSWORD=
OWNER_EMAIL=
OWNER_PASSWORD=
MANAGER_EMAIL=
MANAGER_PASSWORD=
CASHIER_EMAIL=
CASHIER_PASSWORD=
WAREHOUSE_EMAIL=
WAREHOUSE_PASSWORD=
```

Run the tests and open the report:

```bash
npx playwright test allRoles --workers=1 --reporter=html
npx playwright show-report
```

---

<div align="center">

**Badruddoza Dhrubo** · SQA Engineer candidate

</div>
