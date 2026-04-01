// pages/recovery/submit.js
Page({
  data: {
    wineList: ['茅台', '五粮液', '洋河', '剑南春', '泸州老窖', '威士忌', '白兰地', '红酒', '啤酒', '其他'],
    wineIndex: -1,
    formData: {
      tableNumber: '',
      wineName: '',
      quantity: 1,
      reason: ''
    }
  },

  onLoad() {
    // 加载酒水列表（可从服务器获取）
    this.loadWineList()
  },

  // 加载酒水列表
  loadWineList() {
    // 实际项目中从服务器获取
    // wx.cloud.callFunction...
  },

  // 输入框变化
  handleInput(e) {
    const { name, value } = e.currentTarget.dataset || e.target.dataset
    const field = e.target.id || name
    
    this.setData({
      [`formData.${field}`]: e.detail.value
    })
  },

  // 选择酒水
  bindWineChange(e) {
    const index = e.detail.value
    this.setData({
      wineIndex: index,
      'formData.wineName': this.data.wineList[index]
    })
  },

  // 减少数量
  decreaseQty() {
    let qty = this.data.formData.quantity
    if (qty > 1) {
      this.setData({
        'formData.quantity': qty - 1
      })
    }
  },

  // 增加数量
  increaseQty() {
    let qty = this.data.formData.quantity
    this.setData({
      'formData.quantity': qty + 1
    })
  },

  // 提交申请
  handleSubmit(e) {
    const { tableNumber, wineName, quantity, reason } = this.data.formData
    
    // 表单验证
    if (!tableNumber) {
      wx.showToast({ title: '请输入桌号', icon: 'none' })
      return
    }
    
    if (!wineName) {
      wx.showToast({ title: '请选择酒水', icon: 'none' })
      return
    }
    
    if (!quantity || quantity < 1) {
      wx.showToast({ title: '请输入正确数量', icon: 'none' })
      return
    }
    
    wx.showLoading({ title: '提交中...' })
    
    wx.cloud.callFunction({
      name: 'wine',
      data: {
        action: 'submitRecovery',
        data: {
          tableNumber: tableNumber,
          wineName: wineName,
          quantity: parseInt(quantity),
          reason: reason || ''
        }
      }
    }).then(res => {
      wx.hideLoading()
      
      if (res.result.success) {
        wx.showToast({ title: '提交成功', icon: 'success' })
        
        // 重置表单
        setTimeout(() => {
          this.setData({
            formData: {
              tableNumber: '',
              wineName: '',
              quantity: 1,
              reason: ''
            },
            wineIndex: -1
          })
        }, 1500)
      } else {
        wx.showToast({ title: res.result.message, icon: 'none' })
      }
    }).catch(err => {
      wx.hideLoading()
      wx.showToast({ title: '提交失败', icon: 'none' })
      console.error(err)
    })
  }
})
