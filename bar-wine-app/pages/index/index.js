// pages/index/index.js
const app = getApp()

Page({
  data: {
    userInfo: null,
    roleText: '',
    pendingCount: 0,
    userPendingCount: 0
  },

  onLoad() {
    this.checkUserStatus()
  },

  onShow() {
    if (this.data.userInfo && this.data.userInfo.status === 'approved') {
      this.loadData()
    }
  },

  // 检查用户状态
  checkUserStatus() {
    wx.showLoading({ title: '加载中...' })
    
    wx.cloud.callFunction({
      name: 'user',
      data: {
        action: 'getMyInfo',
        data: {}
      }
    }).then(res => {
      wx.hideLoading()
      
      if (res.result.success) {
        const user = res.result.data
        this.setData({
          userInfo: user,
          roleText: this.getRoleText(user.role)
        })
        
        if (user.status === 'approved') {
          this.loadData()
        }
      }
    }).catch(err => {
      wx.hideLoading()
      console.error(err)
    })
  },

  // 加载数据
  loadData() {
    // 加载待审批数量（吧台和领导）
    if (this.data.userInfo.role === 'bar') {
      this.loadPendingCount()
    }
    if (this.data.userInfo.role === 'leader') {
      this.loadUserPendingCount()
    }
  },

  // 加载待审批数量
  loadPendingCount() {
    const db = wx.cloud.database()
    
    Promise.all([
      db.collection('wine_recovery').where({ status: 'pending' }).count(),
      db.collection('wine_storage').where({ status: 'pending' }).count()
    ]).then(([recovery, storage]) => {
      this.setData({
        pendingCount: recovery.total + storage.total
      })
    })
  },

  // 加载待审批员工数量
  loadUserPendingCount() {
    const db = wx.cloud.database()
    
    db.collection('users').where({ status: 'pending' }).count().then(res => {
      this.setData({
        userPendingCount: res.total
      })
    })
  },

  // 登录
  handleLogin() {
    wx.showLoading({ title: '登录中...' })
    
    wx.cloud.callFunction({
      name: 'user',
      data: {
        action: 'getMyInfo',
        data: {}
      }
    }).then(res => {
      wx.hideLoading()
      
      if (res.result.success && res.result.data) {
        this.setData({
          userInfo: res.result.data,
          roleText: this.getRoleText(res.result.data.role)
        })
      } else {
        // 未注册，跳转到申请页面
        wx.navigateTo({
          url: '/pages/apply/apply'
        })
      }
    }).catch(err => {
      wx.hideLoading()
      console.error(err)
      wx.showToast({
        title: '登录失败',
        icon: 'none'
      })
    })
  },

  // 获取角色文本
  getRoleText(role) {
    const roleMap = {
      'waiter': '服务员',
      'bar': '吧台',
      'leader': '领导',
      'admin': '管理员'
    }
    return roleMap[role] || '员工'
  },

  // 页面跳转
  goToRecovery() {
    wx.navigateTo({ url: '/pages/recovery/submit' })
  },

  goToStorage() {
    wx.navigateTo({ url: '/pages/storage/submit' })
  },

  goToMyApplications() {
    wx.navigateTo({ url: '/pages/my-applications/index' })
  },

  goToPending() {
    wx.navigateTo({ url: '/pages/pending/index' })
  },

  goToAllRecords() {
    wx.navigateTo({ url: '/pages/records/index' })
  },

  goToUserApproval() {
    wx.navigateTo({ url: '/pages/user-approval/index' })
  },

  goToStatistics() {
    wx.navigateTo({ url: '/pages/statistics/index' })
  },

  goToStaff() {
    wx.navigateTo({ url: '/pages/staff/index' })
  }
})
