## 1. 架构设计

```mermaid
graph TD
    A["React 前端应用"] --> B["Zustand 状态管理"]
    A --> C["组件层"]
    C --> C1["CurrencySelector 货币选择器"]
    C --> C2["AmountInput 金额输入"]
    C --> C3["ResultCard 结果卡片（含迷你图）"]
    C --> C4["SettingsPanel 设置面板"]
    C --> C5["MiniChart 迷你折线图"]
    B --> D["数据层"]
    D --> D1["localStorage 本地存储"]
    D --> D2["Mock 汇率数据（7天历史）"]
    D --> D3["汇率计算工具函数"]
```

## 2. 技术说明

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **样式方案**：Tailwind CSS 3
- **状态管理**：Zustand
- **图标库**：Lucide React
- **图表方案**：原生 SVG 绘制迷你折线图（无需额外图表库，减少依赖）
- **数据存储**：localStorage（浏览器本地存储）
- **数据源**：内置 Mock 数据（模拟实时汇率 API 数据）

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 汇率换算主页面 |

## 4. 数据模型

### 4.1 类型定义

```typescript
// 货币类型
interface Currency {
  code: string;       // USD, EUR, CNY, etc.
  name: string;       // 货币全称
  symbol: string;     // 货币符号 $, €, ¥
  flag: string;       // 国旗 emoji
}

// 单日汇率数据点
interface RatePoint {
  date: string;       // YYYY-MM-DD
  rate: number;       // 相对基础货币的汇率
}

// 货币汇率数据（含7天历史）
interface CurrencyRate {
  currency: Currency;
  currentRate: number;
  history: RatePoint[]; // 最近7天数据
  changePercent: number; // 一周涨跌幅百分比
}

// 用户设置
interface UserSettings {
  baseCurrency: string;           // 基础货币代码
  dataSource: 'mock' | 'custom';  // 数据源
  customRates: Record<string, number>; // 自定义汇率
}

// 应用全局状态
interface AppState {
  baseCurrency: string;
  amount: number;
  rates: CurrencyRate[];
  settings: UserSettings;
  setBaseCurrency: (code: string) => void;
  setAmount: (amount: number) => void;
  setCustomRate: (currencyCode: string, rate: number) => void;
  setDataSource: (source: 'mock' | 'custom') => void;
  resetSettings: () => void;
}
```

## 5. 项目目录结构

```
src/
├── components/
│   ├── CurrencySelector.tsx    # 货币选择器
│   ├── AmountInput.tsx         # 金额输入框
│   ├── ResultCard.tsx          # 换算结果卡片
│   ├── ResultList.tsx          # 结果列表容器
│   ├── MiniChart.tsx           # 迷你折线图（SVG）
│   ├── SettingsPanel.tsx       # 设置面板抽屉
│   └── Header.tsx              # 顶部标题栏
├── hooks/
│   └── useLocalStorage.ts      # localStorage Hook
├── store/
│   └── useCurrencyStore.ts     # Zustand 状态管理
├── data/
│   └── mockRates.ts            # Mock 汇率数据
├── utils/
│   ├── currency.ts             # 汇率计算工具
│   └── format.ts               # 格式化工具
├── types/
│   └── index.ts                # TypeScript 类型定义
├── App.tsx                     # 主应用组件
├── main.tsx                    # 入口文件
└── index.css                   # 全局样式
```

## 6. 核心实现要点

1. **汇率换算逻辑**：以基础货币为基准，通过汇率交叉计算得出目标货币金额
2. **迷你折线图**：使用原生 SVG `<path>` 绘制，根据数据点计算贝塞尔曲线，涨跌自动上色
3. **本地存储**：通过 Zustand 中间件或自定义 Hook 实现设置自动持久化
4. **数据源切换**：Mock 数据模拟真实汇率，Custom 模式下使用用户手动输入的汇率
5. **响应式数字动画**：使用 CSS transition 实现金额变化平滑过渡
