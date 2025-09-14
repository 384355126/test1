<template>
  <div class="table-manage">
    <!-- 搜索区域 -->
    <div class="search-area" v-if="$slots.search">
      <el-form :inline="true" :model="searchForm" class="search-form">
        <slot name="search"></slot>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="operate-area" v-if="$slots.operate">
      <slot name="operate"></slot>
    </div>

    <!-- 表格区域 -->
    <div class="table-area">
      <slot></slot>
    </div>

    <!-- 分页区域 -->
    <div class="pagination-area" v-if="$slots.page">
      <slot name="page"></slot>
    </div>

    <!-- 表单对话框 -->
    <slot name="form"></slot>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// 搜索表单数据
const searchForm = ref({});
</script>

<style scoped>
.table-manage {
  padding: 20px;
  background-color: #fff;
  border-radius: 4px;
}

.search-area {
  margin-bottom: 20px;
}

.search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.operate-area {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
}

.table-area {
  margin-bottom: 20px;
}

.pagination-area {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>