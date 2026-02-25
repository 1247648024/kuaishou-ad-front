<template>
  <el-table class="content-table" :show-header="showHeader" ref="table" v-bind="$attrs" v-on="$listeners">
    <slot></slot>
  </el-table>
</template>

<script>
export default {
  name: 'MetaStyleTableWrapper',
  emits: ['scroll'],
  inheritAttrs: false,
  props: {
    showHeader: {
      type: Boolean,
      default: function () {
        return true;
      }
    }
  },
  mounted() {
    this.$refs.table.$refs.bodyWrapper.addEventListener('scroll', (e) => this.$emit('scroll', e));
  }
}
</script>

<style scoped lang="scss">
@use "src/assets/scss/global";
@use 'src/assets/scss/sfc-public-scope' as sps;

.content-table {
  margin-top: 35px;
  background: transparent !important;
  padding: 0 34px;
  @include sps.flexible-el-table;

  tr {
    background: transparent !important;
  }

  th {
    background: transparent !important;
  }

  ::v-deep {
    @include sps.column-not-primary;

    .cell[class] {
      overflow: visible;
      padding-left: 14px;
    }

    .el-table__expand-icon {
      vertical-align: .4ex;
      margin-right: 0;
      margin-left: -24px;
      display: flex !important;
      justify-content: center;
      align-items: center !important;
    }


    .el-table__header[class] {
      font-size: 13px;

      thead th {
        @include global.normal-text-style;
        font-family: 'Inter';
        font-style: normal;
        font-weight: 700;
        font-size: 16px;
        line-height: 24px;
        align-items: center;
        color: #4B4B4B;

        & > .cell span {
          margin: 0 !important;
        }
      }

      .el-table__cell {
        border: none;
      }
    }

    .el-table__body {
      @include global.normal-text-style(14px);

      td .cell {
        line-height: 41px;
        height: 41px;
      }
    }

    .el-table__empty-block {
      width: 100% !important;
    }
  }

}
</style>
<style>
.el-table--enable-row-hover .el-table__body tr:hover > td.el-table__cell {
  background-color: #FAFAFA !important;
}

.el-table__cell .cell {
  display: flex;
  align-items: center;
}

</style>
