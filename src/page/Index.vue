<template>
  <div class="index-page">

    <div v-if="key">

      <div class="headers">
        <h1>广告数据统计</h1>
      </div>
      <div style="padding-right: 50px;display: flex; gap: 20px; align-items: center; justify-content: flex-end">
        <div>adid:</div>
        <div style="width: 200px">
          <el-input width="100" v-model="adid" placeholder="请输入adid"></el-input>
        </div>

        <el-button @click="doSearch" type="primary">搜索</el-button>
        <el-button @click="newAppClick" type="primary">设置APP</el-button>
        <el-button @click="setAccountConfigClick" type="primary">设置账号</el-button>
      </div>
      <div class="container">
        <MetaStyleTableWrapper ref="tableWrapper" @scroll="handleTableBodyScroll" :data="adFeedbackList" class="staticTable user-record-table"
                               size="medium">
          <el-table-column label="app名称" min-width="120" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.appName }}</span>
            </template>
          </el-table-column>
          <el-table-column label="adid" min-width="120" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.adId }}</span>
            </template>
          </el-table-column>
          <el-table-column label="广告创意Id" min-width="120" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.dynamicCreativeId }}</span>
            </template>
          </el-table-column>
          <el-table-column label="点击数量" min-width="100" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.clickCount }}</span>
            </template>
          </el-table-column>
          <el-table-column label="激活数" min-width="100" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.activeCount }}</span>
            </template>
          </el-table-column>
          <el-table-column label="次留数" min-width="100" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.nextStayCount }}</span>
            </template>
          </el-table-column>
          <el-table-column label="拉回数" min-width="100" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.retractCount }}</span>
            </template>
          </el-table-column>
          <el-table-column label="上报数" min-width="100" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.trackingSuccessCount }}</span>
            </template>
          </el-table-column>
          <el-table-column label="更新时间" min-width="150" align="left">
            <template slot-scope="scope">
              <span>{{ formatTimeToLocal(scope.row.updateTime) }}</span>
            </template>
          </el-table-column>
<!--          <el-table-column label="操作" min-width="150" align="left">-->
<!--            <template slot-scope="scope">-->
<!--              <div class="view_result-button">-->
<!--                <el-button type="primary" @click="editButtonClicked(scope.row)">修改</el-button>-->
<!--                <el-button type="danger" @click="deleteButtonClicked(scope.row)">删除</el-button>-->
<!--              </div>-->
<!--            </template>-->
<!--          </el-table-column>-->
        </MetaStyleTableWrapper>
        <el-dialog :title="editTitle" :visible.sync="editDialogFormVisible">
          <el-form :model="form">
            <el-form-item label="app名称" label-width="120px">
              <el-input v-model="form.appName" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="adid" label-width="120px">
              <el-input v-model="form.adId" autocomplete="off"></el-input>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="editDialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="onEditDialogConfirm">确 定</el-button>
          </div>
        </el-dialog>
        <el-dialog title="账号设置" :visible.sync="accountConfigEditDialogVisible">
          <el-form :model="accountConfigform">
            <el-form-item label="账号ID" label-width="120px">
              <el-input v-model="accountConfigform.accountId" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="密钥" label-width="120px">
              <el-input v-model="accountConfigform.accessToken" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="留存密钥" label-width="120px">
              <el-input v-model="accountConfigform.accessToken2" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="回传比例" label-width="120px">
              <el-input v-model="accountConfigform.callbackRatio" autocomplete="off"></el-input>(0-1]
            </el-form-item>
            <el-form-item label="激活只要新增，不要流失回流" label-width="120px">
              <el-radio v-model="accountConfigform.activeOnlyAdd" :label="0">否</el-radio>
              <el-radio v-model="accountConfigform.activeOnlyAdd" :label="1">是</el-radio>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="accountConfigEditDialogVisible = false">取 消</el-button>
            <el-button type="primary" @click="onAccountConfigEditDialogConfirm">确 定</el-button>
          </div>
        </el-dialog>
      </div>

      <div style="display: flex; gap: 10px; align-items: center; justify-content: flex-end; padding: 20px">
        <div>总共：{{total}} </div>
        <div style="display: flex; align-items: center; justify-content: center">当前第：<div style="width: 80px;">
          <el-input width="100" v-model="page" @change="doSearch"></el-input></div>&nbsp;&nbsp;页
        </div>
        <div style="display: flex; align-items: center; justify-content: center">每页：<div style="width: 80px;">
          <el-input width="100" v-model="pageSize" @change="doSearch"></el-input></div>&nbsp;&nbsp;条
        </div>
        <el-button @click="prePageClick" type="primary">上一页</el-button>
        <el-button @click="nextPageClick" type="primary">下一页</el-button>
      </div>

    </div>

    <div v-if="!key">
      <h1>出错啦！</h1>
    </div>



  </div>
</template>

<script>
import MetaStyleTableWrapper from '../components/MetaStyleTableWrapper'
import { Loading } from 'element-ui'
import {
  saveAd,
  getAdList,
  deleteAd,
  saveAccountConfig
} from '../api/api'

export default {
  name: 'Index',
  components: {
    MetaStyleTableWrapper
  },
  data () {
    return {
      editDialogFormVisible: false,
      accountConfigEditDialogVisible: false,
      editTitle: '设置APP',
      adid: '',
      form: {
        id: null,
        appName: null,
        dynamicCreativeId: null,
        adId: null
      },
      accountConfigform: {
        accountId: null,
        accessToken: null,
        accessToken2: null,
        callbackRatio: 1,
        activeOnlyAdd: 0
      },
      isLoading: false,
      loadingInstance: null,
      noMoreContent: false,
      page: 1,
      pageSize: 10,
      total: 0,
      adFeedbackList: [],
      key: null
    }
  },
  mounted () {
    this.key = this.$route.query.key
    if (this.key) {
      sessionStorage.setItem('key', this.key)
      setTimeout(() => {
        // this.getAds(this.page).then((res) => {
        //   if (res) this.loadUntilScroll()
        // })
        this.doSearch()
      }, 50)
    }
  },
  computed: {

  },
  methods: {
    prePageClick () {
      if (this.page === 1) {
        return
      }
      this.page -= 1
      this.doSearch()
    },
    nextPageClick () {
      this.page += 1
      this.doSearch()
    },
    doSearch () {
      getAdList(this.page, this.pageSize, this.adid).then(res => {
        console.log('getAdList  res:', res)
        this.total = res.data.data.total
        this.adFeedbackList = res.data.data.adFeedbackDTOs
      }).catch(err => {
        console.error('getAdList  err:', err)
      })
    },

    // async loadUntilScroll () {
    //   const tbody = this.$refs.tableWrapper.$refs.table.$refs.bodyWrapper
    //   if (tbody.scrollHeight === tbody.clientHeight && !this.noMoreContent) {
    //     await this.getAds(++this.page)
    //     this.loadUntilScroll()
    //   }
    // },
    // async getAds (pageIndex) {
    //   if (this.isLoading) {
    //     return false
    //   }
    //   this.isLoading = true
    //   const pros = getAdList(pageIndex, this.pageSize)
    //   try {
    //     const res = await pros
    //     this.total = Number(res.data.data.total)
    //     if (res.data.data.adFeedbackDTOs.length === 0) {
    //       this.noMoreContent = true
    //     } else {
    //       for (const adFeedback of res.data.data.adFeedbackDTOs) {
    //         this.adFeedbackList.push(adFeedback)
    //       }
    //     }
    //   } catch (e) {
    //     this.$message.error('服务器异常请稍后重试')
    //     return false
    //   }
    //   this.isLoading = false
    //   console.log('this.adFeedbackList', this.adFeedbackList)
    //   return true
    // },
    // handleTableBodyScroll (e) {
    //   if (this.noMoreContent) return
    //   const tbody = this.$refs.tableWrapper.$refs.table.$refs.bodyWrapper
    //   if (tbody.scrollTop + tbody.clientHeight >= tbody.scrollHeight - 100) {
    //     this.getAds(this.page + 1).then(res => {
    //       if (res) this.page += 1
    //     })
    //   }
    // },
    formatTimeToLocal (time) {
      if (time) {
        let t = new Date(time)
        return t.toLocaleString()
      }
    },
    // editButtonClicked: function (row) {
    //   this.editTitle = '修改APP'
    //   this.form.id = row.id
    //   this.form.appName = row.appName
    //   this.form.dynamicCreativeId = row.dynamicCreativeId
    //   this.editDialogFormVisible = true
    // },
    newAppClick () {
      this.editTitle = '新建APP'
      this.form.id = null
      this.form.appName = null
      this.form.adId = null
      this.editDialogFormVisible = true
    },
    setAccountConfigClick () {
      this.accountConfigform.accountId = null
      this.accountConfigform.accessToken = null
      this.accountConfigform.accessToken2 = null
      this.accountConfigform.callbackRatio = 1
      this.accountConfigform.activeOnlyAdd = 0
      this.accountConfigEditDialogVisible = true
    },
    // deleteButtonClicked (row) {
    //   this.$confirm('此操作将永久删除该文件, 是否继续?', '提示', {
    //     confirmButtonText: '确定',
    //     cancelButtonText: '取消',
    //     type: 'warning'
    //   }).then(() => {
    //     deleteAd(row.id).then(res => {
    //       this.adFeedbackList = this.adFeedbackList.filter((item) => item.id != row.id);
    //     }).catch(err => {
    //       console.error('deleteAd  err:', err)
    //       this.$message.error('删除失败')
    //     })
    //   }).catch(() => {
    //   })
    // },
    onEditDialogConfirm () {
      console.log('onEditDialogConfirm  this.form === ', this.form)
      if (!this.form.appName && !this.form.adId) {
        this.$message.error('请填写app名称和adid')
        return
      }
      saveAd(this.form).then(res => {
        if (res.data.ret === 0) {
          this.$message.success('设置成功')
          this.editDialogFormVisible = false
        } else {
          this.$message.error(res.data.msg)
        }
      }).catch(err => {
        console.error('saveAd  err:', err)
        this.$message.error('修改信息失败')
      })
    },
    onAccountConfigEditDialogConfirm () {
      if (!this.accountConfigform.accountId) {
        this.$message.error('请填写账号id')
        return
      }

      saveAccountConfig(this.accountConfigform).then(res => {
        if (res.data.ret === 0) {
          this.$message.success('设置成功')
          this.accountConfigEditDialogVisible = false
        } else {
          this.$message.error(res.data.msg)
        }
      }).catch(err => {
        console.error('saveAccountConfig  err:', err)
        this.$message.error('修改信息失败')
      })
    },
    showLoading: function () {
      this.loadingInstance = Loading.service({ fullscreen: true, text: '请稍后' })
    },
    closeLoading: function () {
      if (this.loadingInstance != null) {
        this.loadingInstance.close()
        this.loadingInstance = null
      }
    }

  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
  .index-page {
    background-color: white;
    position: absolute;
    width: 100%;
    height: 100%;
  }

  .headers {
    width: 100%;
    height: 100px;
    padding: 20px 0;
    text-align: center;
  }

  .container {
    width: 100%;
  }

</style>
