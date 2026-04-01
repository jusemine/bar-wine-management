// 数据库配置和集合定义
// 使用微信云开发数据库

const db = wx.cloud.database()
const _ = db.command

// 集合名称
const COLLECTIONS = {
  USERS: 'users',                    // 用户表
  ENTERPRISES: 'enterprises',         // 企业表
  WINE_RECOVERY: 'wine_recovery',   // 回收酒水表
  WINE_STORAGE: 'wine_storage',     // 存酒表
  WINE_LIST: 'wine_list'            // 酒水列表（预设）
}

// 用户状态
const USER_STATUS = {
  PENDING: 'pending',     // 待审批
  APPROVED: 'approved',    // 已通过
  REJECTED: 'rejected',    // 已拒绝
  DISABLED: 'disabled'     // 已禁用
}

// 用户角色
const USER_ROLES = {
  WAITER: 'waiter',    // 服务员
  BAR: 'bar',          // 吧台
  LEADER: 'leader',    // 领导
  ADMIN: 'admin'       // 超级管理员
}

// 申请状态
const APPLICATION_STATUS = {
  PENDING: 'pending',     // 待审批
  APPROVED: 'approved',   // 已通过
  REJECTED: 'rejected',   // 已拒绝
  CANCELLED: 'cancelled'  // 已撤销
}

module.exports = {
  db,
  _,
  COLLECTIONS,
  USER_STATUS,
  USER_ROLES,
  APPLICATION_STATUS
}
