# 酒吧酒水管理小程序

## 功能概述

### 1. 用户管理
- 服务员申请加入企业
- 领导审批
- 角色权限管理

### 2. 回收酒水
- 服务员提交回收申请
- 记录桌号、酒水名称、数量
- 吧台确认审批
- 未审批前可撤销/修改

### 3. 存酒管理
- 服务员提交存酒申请
- 记录桌号、酒水名称、数量、客人手机号
- 吧台确认审批
- 未审批前可撤销/修改

## 用户角色

| 角色 | 权限 |
|------|------|
| 服务员 | 提交申请、查看自己的申请、撤销/修改未审批申请 |
| 吧台 | 审批回收/存酒申请、确认数量、查看所有记录 |
| 领导 | 审批员工加入、查看统计报表、管理员工 |
| 超级管理员 | 全部权限 |

## 审批流程

### 员工加入流程
```
服务员提交申请 → 领导审批 → 通过/拒绝
```

### 回收酒水流程
```
服务员提交 → 吧台确认数量 → 审批通过/拒绝
     ↓
  可撤销/修改（审批前）
```

### 存酒流程
```
服务员提交（含手机号）→ 吧台确认数量 → 审批通过/拒绝
              ↓
          可撤销/修改（审批前）
```

## 数据库设计

### 用户表 (users)
```javascript
{
  _id: String,           // 用户ID
  openid: String,        // 微信openid
  name: String,          // 姓名
  phone: String,         // 手机号
  role: String,          // 角色：waiter/bar/leader/admin
  enterprise_id: String, // 企业ID
  status: String,        // 状态：pending/approved/rejected
  created_at: Date,      // 创建时间
  approved_at: Date      // 审批时间
}
```

### 回收酒水表 (wine_recovery)
```javascript
{
  _id: String,
  waiter_id: String,     // 服务员ID
  waiter_name: String,   // 服务员姓名
  table_number: String,  // 桌号
  wine_name: String,     // 酒水名称
  quantity: Number,      // 数量
  reason: String,        // 回收原因（可选）
  status: String,        // 状态：pending/approved/rejected/cancelled
  bar_id: String,        // 吧台确认人ID
  bar_name: String,      // 吧台确认人姓名
  confirmed_quantity: Number, // 吧台确认的数量
  created_at: Date,      // 创建时间
  processed_at: Date,    // 处理时间
  remark: String         // 备注
}
```

### 存酒表 (wine_storage)
```javascript
{
  _id: String,
  waiter_id: String,     // 服务员ID
  waiter_name: String,   // 服务员姓名
  table_number: String,  // 桌号
  wine_name: String,     // 酒水名称
  quantity: Number,      // 数量
  customer_phone: String,// 客人手机号
  status: String,        // 状态：pending/approved/rejected/cancelled
  bar_id: String,        // 吧台确认人ID
  bar_name: String,      // 吧台