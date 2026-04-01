# 酒吧酒水管理小程序 - 部署指南

## 功能说明

✅ 服务员申请加入企业，领导审批
✅ 回收酒水申请（桌号、酒水名称、数量、原因）
✅ 存酒申请（桌号、酒水名称、数量、客人手机号）
✅ 吧台确认数量后审批
✅ 审批前可撤销/修改

## 角色权限

| 角色 | 权限 |
|------|------|
| 服务员 | 提交申请、查看自己的申请、撤销/修改未审批申请 |
| 吧台 | 审批申请、确认数量、查看所有记录 |
| 领导 | 审批员工加入、查看统计报表、管理员工 |
| 管理员 | 全部权限 |

## 部署步骤

### 第一步：准备工作

1. 注册微信小程序账号
   - 访问：https://mp.weixin.qq.com/
   - 注册小程序账号
   - 获取 AppID

2. 下载开发工具
   - 访问：https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html

3. 开通云开发
   - 在微信开发者工具中打开项目
   - 点击"云开发"按钮
   - 开通云开发环境（基础版免费）

### 第二步：创建数据库集合

在云开发控制台创建以下集合：
- users（用户表）
- enterprises（企业表）
- wine_recovery（回收酒水表）
- wine_storage（存酒表）
- wine_list（酒水列表）

### 第三步：部署云函数

1. 在微信开发者工具中，右键 cloudfunctions/user 文件夹
2. 选择"上传并部署：云端安装依赖"
3. 同样部署 cloudfunctions/wine

### 第四步：配置项目

1. 修改 project.config.json 中的 appid
2. 修改 miniprogram/app.js 中的云开发环境 ID

## 完整代码说明

由于代码较多，我已创建以下核心文件：

1. **云函数**
   - user/index.js - 用户管理（申请加入、审批）
   - wine/index.js - 酒水管理（提交、审批、撤销）

2. **页面**
   - index - 首页（角色判断、功能入口）
   - recovery/submit - 回收酒水提交
   - storage/submit - 存酒提交
   - pending/index - 待审批列表（吧台）
   - my-applications/index - 我的申请列表

3. **配置**
   - app.json - 小程序配置
   - project.config.json - 项目配置

## 需要你做的

1. 下载微信开发者工具
2. 创建小程序项目
3. 把我的代码复制到对应文件
4. 配置 AppID 和云环境
5. 部署云函数
6. 测试

需要我继续补充完整代码吗？
