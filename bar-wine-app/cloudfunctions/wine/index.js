// 云函数：酒水管理（回收和存酒）
// 部署到微信云开发

const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_ENVIRONMENT_ID })

const db = cloud.database()
const _ = db.command

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const { action, data } = event

  switch (action) {
    // ========== 回收酒水 ==========
    case 'submitRecovery': // 提交回收申请
      return await submitRecovery(data, wxContext)
    
    case 'updateRecovery': // 修改回收申请
      return await updateRecovery(data, wxContext)
    
    case 'cancelRecovery': // 撤销回收申请
      return await cancelRecovery(data, wxContext)
    
    case 'approveRecovery': // 审批回收申请
      return await approveRecovery(data, wxContext)
    
    case 'getRecoveryList': // 获取回收列表
      return await getRecoveryList(data, wxContext)
    
    case 'getMyRecoveryList': // 获取我的回收列表
      return await getMyRecoveryList(data, wxContext)
    
    // ========== 存酒 ==========
    case 'submitStorage': // 提交存酒申请
      return await submitStorage(data, wxContext)
    
    case 'updateStorage': // 修改存酒申请
      return await updateStorage(data, wxContext)
    
    case 'cancelStorage': // 撤销存酒申请
      return await cancelStorage(data, wxContext)
    
    case 'approveStorage': // 审批存酒申请
      return await approveStorage(data, wxContext)
    
    case 'getStorageList': // 获取存酒列表
      return await getStorageList(data, wxContext)
    
    case 'getMyStorageList': // 获取我的存酒列表
      return await getMyStorageList(data, wxContext)
    
    default:
      return { success: false, message: '未知操作' }
  }
}

// ==================== 回收酒水 ====================

// 提交回收申请
async function submitRecovery(data, wxContext) {
  try {
    const { tableNumber, wineName, quantity, reason } = data
    
    // 获取服务员信息
    const user = await db.collection('users')
      .where({ openid: wxContext.OPENID })
      .get()
    
    if (user.data.length === 0 || user.data[0].status !== 'approved') {
      return { success: false, message: '无权限' }
    }
    
    const waiter = user.data[0]
    
    // 创建回收申请
    const result = await db.collection('wine_recovery').add({
      data: {
        waiter_id: waiter._id,
        waiter_name: waiter.name,
        table_number: tableNumber,
        wine_name: wineName,
        quantity: parseInt(quantity),
        reason: reason || '',
        status: 'pending',
        bar_id: null,
        bar_name: null,
        confirmed_quantity: null,
        created_at: db.serverDate(),
        processed_at: null,
        remark: ''
      }
    })
    
    return { success: true, message: '提交成功', data: { id: result._id } }
  } catch (error) {
    console.error(error)
    return { success: false, message: '提交失败，请重试' }
  }
}

// 修改回收申请（仅审批前）
async function updateRecovery(data, wxContext) {
  try {
    const { id, tableNumber, wineName, quantity, reason } = data
    
    // 检查权限和状态
    const application = await db.collection('wine_recovery').doc(id).get()
    
    if (!application.data) {
      return { success: false, message: '申请不存在' }
    }
    
    if (application.data.status !== 'pending') {
      return { success: false, message: '该申请已审批，无法修改' }
    }
    
    // 检查是否是自己的申请
    const user = await db.collection('users')
      .where({ openid: wxContext.OPENID })
      .get()
    
    if (user.data[0]._id !== application.data.waiter_id) {
      return { success: false, message: '无权修改他人申请' }
    }
    
    // 更新申请
    await db.collection('wine_recovery').doc(id).update({
      data: {
        table_number: tableNumber