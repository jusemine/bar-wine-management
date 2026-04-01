// 云函数：用户管理
// 部署到微信云开发

const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_ENVIRONMENT_ID })

const db = cloud.database()
const _ = db.command

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const { action, data } = event

  switch (action) {
    case 'apply': // 服务员申请加入
      return await applyJoin(data, wxContext)
    
    case 'approve': // 领导审批
      return await approveUser(data, wxContext)
    
    case 'getMyInfo': // 获取我的信息
      return await getMyInfo(wxContext)
    
    case 'getPendingUsers': // 获取待审批用户列表
      return await getPendingUsers(data, wxContext)
    
    case 'getUserList': // 获取用户列表
      return await getUserList(data, wxContext)
    
    default:
      return { success: false, message: '未知操作' }
  }
}

// 申请加入企业
async function applyJoin(data, wxContext) {
  try {
    const { name, phone, enterpriseCode, role = 'waiter' } = data
    
    // 检查是否已存在
    const existUser = await db.collection('users')
      .where({
        openid: wxContext.OPENID
      })
      .get()
    
    if (existUser.data.length > 0) {
      return { success: false, message: '您已申请过，请等待审批' }
    }
    
    // 查找企业
    const enterprise = await db.collection('enterprises')
      .where({
        code: enterpriseCode
      })
      .get()
    
    if (enterprise.data.length === 0) {
      return { success: false, message: '企业代码不存在' }
    }
    
    // 创建用户申请
    const result = await db.collection('users').add({
      data: {
        openid: wxContext.OPENID,
        name: name,
        phone: phone,
        role: role,
        enterprise_id: enterprise.data[0]._id,
        enterprise_name: enterprise.data[0].name,
        status: 'pending',
        created_at: db.serverDate(),
        approved_at: null,
        approved_by: null
      }
    })
    
    return { success: true, message: '申请已提交，请等待审批' }
  } catch (error) {
    console.error(error)
    return { success: false, message: '申请失败，请重试' }
  }
}

// 审批用户
async function approveUser(data, wxContext) {
  try {
    const { userId, approved } = data
    
    // 获取审批人信息
    const approver = await db.collection('users')
      .where({
        openid: wxContext.OPENID
      })
      .get()
    
    if (approver.data.length === 0) {
      return { success: false, message: '审批人不存在' }
    }
    
    // 检查权限（领导或管理员）
    if (approver.data[0].role !== 'leader' && approver.data[0].role !== 'admin') {
      return { success: false, message: '无审批权限' }
    }
    
    // 更新用户状态
    await db.collection('users').doc(userId).update({
      data: {
        status: approved ? 'approved' : 'rejected',
        approved_at: db.serverDate(),
        approved_by: approver.data[0]._id
      }
    })
    
    return { success: true, message: approved ? '已通过' : '已拒绝' }
  } catch (error) {
    console.error(error)
    return { success: false, message: '审批失败，请重试' }
  }
}

// 获取我的信息
async function getMyInfo(wxContext) {
  try {
    const user = await db.collection('users')
      .where({
        openid: wxContext.OPENID
      })
      .get()
    
    if (user.data.length === 0) {
      return { success: false, message: '用户不存在', data: null }
    }
    
    return { success: true, data: user.data[0] }
  } catch (error) {
    console.error(error)
    return { success: false, message: '获取信息失败' }
  }
}

// 获取待审批用户列表
async function getPendingUsers(data, wxContext) {
  try {
    // 获取