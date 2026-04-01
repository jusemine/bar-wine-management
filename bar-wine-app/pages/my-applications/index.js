// pages/my-applications/index.js
Page({
  data: {
    currentTab: 'recovery',
    recoveryList: [],
    storageList: []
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

  // 加载我的回收申请
  loadRecoveryList() {
    wx.cloud.callFunction({
      name: 'wine',
      data: { action: 'getMyRecoveryList', data: {} }
    }).then(res => {
      if (res.result.success) {
        this.setData({ recoveryList: res.result.data })
      }
    })
  },

  // 加载我的存酒申请
  loadStorageList() {
    wx.cloud.callFunction({
      name: 'wine',
      data: { action: 'getMyStorageList', data: {} }
    }).then(res => {
      if (res.result.success) {
        this.setData({ storageList: res.result.data })
      }
    })
  },

  // 修改申请
  handleEdit(e) {
    const { item, type } = e.currentTarget.dataset
    
    // 跳转到编辑页面
    wx.navigateTo({
      url: `/pages/${type}/edit?id=${item._id}`
    })
  },

  // 撤销申请
  handleCancel(e) {
    const { id, type } = e.currentTarget.dataset
    
    wx.showModal({
      title: '确认撤销',
      content: '确定要撤销此申请吗？',
      success: (res) => {
        if (res.confirm) {
          this.doCancel(id, type)
        }
      }
    })
  },

  // 执行撤销
  doCancel(id, type) {
    wx.showLoading({ title: '撤销中...' })
    
    const action = type === 'recovery' ? 'cancelRecovery' : 'cancelStorage'
    
    wx.cloud.callFunction({
      name: 'wine',
      data: { action, data: { id } }
    }).then(res => {
      wx.hideLoading()
      
      if (res.result.success) {
        wx.showToast({ title: '已撤销', icon: 'success' })
        this.loadData()
      } else {
        wx.showToast({ title: res.result.message, icon: 'none' })
      }
    }).catch(err => {
      wx.hideLoading()
      wx.showToast({ title: '撤销失败', icon: 'none' })
    })
  }
})
