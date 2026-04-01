// pages/pending/index.js
Page({
  data: {
    currentTab: 'recovery',
    recoveryList: [],
    storageList: [],
    confirmedQty: {}
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  // 切换标签
  switchTab(e) {
    this.setData({ currentTab: e.currentTarget.dataset.tab })
  },

  // 加载数据
  loadData() {
    this.loadRecoveryList()
    this.loadStorageList()
  },

  // 加载回收列表
  loadRecoveryList() {
    wx.cloud.callFunction({
      name: 'wine',
      data: { action: 'getRecoveryList', data: { status: 'pending' } }
    }).then(res => {
      if (res.result.success) {
        this.setData({ recoveryList: res.result.data })
      }
    })
  },

  // 加载存酒列表
  loadStorageList() {
    wx.cloud.callFunction({
      name: 'wine',
      data: { action: 'getStorageList', data: { status: 'pending' } }
    }).then(res => {
      if (res.result.success) {
        this.setData({ storageList: res.result.data })
      }
    })
  },

  // 输入确认数量
  inputQty(e) {
    const { id, type } = e.currentTarget.dataset
    this.setData({
      [`confirmedQty.${type}_${id}`]: e.detail.value
    })
  },

  // 审批通过
  handleApprove(e) {
    const { id, type } = e.currentTarget.dataset
    const qtyKey = `${type}_${id}`
    const confirmedQty = this.data.confirmedQty[qtyKey]
    
    if (!confirmedQty) {
      wx.showToast({ title: '请输入确认数量', icon: 'none' })
      return
    }
    
    wx.showModal({
      title: '确认',
      content: `确认数量：${confirmedQty}，是否通过？`,
      success: (res) => {
        if (res.confirm) {
          this.doApprove(id, type, confirmedQty)
        }
      }
    })
  },

  // 执行审批
  doApprove(id, type, qty) {
    wx.showLoading({ title: '处理中...' })
    
    const action = type === 'recovery' ? 'approveRecovery' : 'approveStorage'
    
    wx.cloud.callFunction({
      name: 'wine',
      data: {
        action: action,
        data: { id, confirmed_quantity: parseInt(qty), approved: true }
      }
    }).then(res => {
      wx.hideLoading()
      if (res.result.success) {
        wx.showToast({ title: '已通过', icon: 'success' })
        this.loadData()
      } else {
        wx.showToast({ title: res.result.message, icon: 'none' })
      }
    }).catch(err => {
      wx.hideLoading()
      wx.showToast({ title: '操作失败', icon: 'none' })
    })
  },

  // 拒绝
  handleReject(e) {
    const { id, type } = e.currentTarget.dataset
    
    wx.showModal({
      title: '拒绝申请',
      editable: true,
      placeholderText: '请输入拒绝原因',
      success: (res) => {
        if (res.confirm) {
          this.doReject(id, type, res.content || '')
        }
      }
    })
  },

  // 执行拒绝
  doReject(id, type, reason) {
    wx.showLoading({ title: '处理中...' })
    
    const action = type === 'recovery' ? 'approveRecovery' : 'approveStorage'
    
    wx.cloud.callFunction({
      name: 'wine',
      data: {
        action: action,
        data: { id, approved: false, remark: reason }
      }
    }).then(res => {
      wx.hideLoading()
      if (res.result.success) {
        wx.showToast({ title: '已拒绝', icon: 'success' })
        this.loadData()
      } else {
        wx.showToast({ title: res.result.message, icon: 'none' })
      }
    })
  }
})
