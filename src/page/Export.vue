<template>
  <div class="index-page">

    <div v-if="key">

      <div class="headers">
        <h1>导出账单</h1>
      </div>
      <div style="display: flex; gap: 20px; align-items: center; justify-content: start; padding: 0 50px">
        <div>选择月份：</div>
        <div style="width: 200px;">
<!--          <el-input width="100" v-model="adid" placeholder="请输入adid"></el-input>-->
          <el-date-picker
            v-model="month"
            type="month"
            format="yyyy-MM"
            value-format="yyyy-MM"
            style="width: 200px"
            :readonly="true"
            :disabled="false"
            :disabled-date="() => true"
            placeholder="选择月份">
          </el-date-picker>
        </div>

        <el-button @click="doExporting" type="primary">导出</el-button>

<!--        :action="`/api/uploadAccountInfoFile?key=${key}`"-->
<!--        :action="`http://localhost:8069/api/uploadAccountInfoFile?key=${key}`"-->
        <el-upload
          class="upload-demo"
          :action="`/api/uploadAccountInfoFile?key=${key}`"
          :on-success="onSuccess"
          :on-error="onError"
          :limit="1">
          <el-button size="small" type="primary">点击上传账户返点信息</el-button>
        </el-upload>
      </div>
      <div v-if="exporting" class="container" style="margin: 50px; display: flex; flex-direction: column; gap: 20px">
        <div class="block" style="display: flex; justify-content: start; align-items: center; gap: 20px; ">
          <div>进度：</div>
          <div style="width: 300px">
            <el-slider v-model="progress"></el-slider>
          </div>
          <div>{{progress}}%</div>
        </div>
        <div class="block" style="display: flex; justify-content: start; align-items: center; gap: 20px; ">
          <div>状态：</div>
          <div>{{message}}</div>
        </div>

        <div v-if="progress == 1" class="block" style="display: flex; justify-content: start; align-items: center; gap: 20px; ">
          <div>请扫码：</div>
          <img width="200px" :src="`/api/getLoginImage?key=${key}&exportKey=${exportKey}`"/>
        </div>
      </div>

    </div>

    <div v-if="!key">
      <h1>出错啦！</h1>
    </div>



  </div>
</template>

<script>
import { Loading } from 'element-ui'
import {
  exportExcelCreateTask,
  getExportExcelProgress,
  downloadZip
} from '../api/api'

export default {
  name: 'Export',
  components: {
  },
  data () {
    return {
      month: '',
      message: '导出中',
      progress: 0,
      exporting: false,
      key: null,
      exportKey: null,
      errorCount: 0
    }
  },
  mounted () {
    this.key = this.$route.query.key
    if (this.key) {
      sessionStorage.setItem('key', this.key)
    }
    this.month = this.getLastMonth()
  },
  computed: {

  },
  methods: {
    getLastMonth () {
      const now = new Date()
      const year = now.getFullYear()
      const month = now.getMonth()
      const last = month === 0 ? { y: year - 1, m: 12 } : { y: year, m: month }
      const str = `${last.y}-${String(last.m).padStart(2, '0')}`
      return str
    },
    onSuccess () {
      this.$message.success('上传成功')
    },
    onError () {
      this.$message.error('上传失败')
    },
    doExporting () {
      console.log('month ==== ', this.month)
      if (!this.month) {
        this.$message.error('请选择月份')
        return
      }
      if (this.exporting) {
        this.$message.error('导出中，请稍后')
        return
      }

      this.exporting = true;
      this.errorCount = 0;
      exportExcelCreateTask(this.month).then(res => {
        console.log('exportExcelCreateTask  res:', res)
        this.exportKey = res.data.data;
        this.pollExportProgress();
      }).catch(err => {
        this.exporting = false;
        this.$message.error('导出失败')
      })
    },
    pollExportProgress: function () {
      getExportExcelProgress(this.exportKey).then(res => {
        // eslint-disable-next-line eqeqeq
        if (res.data.code == 0) {
          this.progress = res.data.data.progress;
          this.message = res.data.data.message;
        }
        if (this.progress === 100) {
          this.exporting = false
          let downloadUrl = '/api/download-export-excel?exportKey=' + this.exportKey
          // let downloadUrl = 'http://localhost:8069/api/download-export-excel?exportKey=' + this.exportKey
          downloadZip(downloadUrl, {}, this.month + '.zip').catch(err => {
            // 统一错误提示
            this.$message.error('下载失败：' + (err.message || '未知错误'))
          })
        } else if (this.progress < 0) {
          this.$message.error('导出失败，' + this.message)
          this.exporting = false;
        } else {
          setTimeout(() => {
            this.pollExportProgress();
          }, 2000)
        }
      }).catch(err => {
        console.error('getExportExcelProgress err:', err)
        this.errorCount += 1
        if (this.errorCount < 10) {
          setTimeout(() => {
            this.pollExportProgress();
          }, 5000)
        } else {
          this.$message.error('导出失败，网络错误')
          this.exporting = false;
        }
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
