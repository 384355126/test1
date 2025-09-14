<template>
  <div class="container">
    <!-- 搜索栏 -->
    <el-form :inline="true" class="mb-4">
      <el-form-item label="学生姓名">
        <el-input 
          v-model="searchParams.studentName" 
          placeholder="请输入学生姓名"
        />
      </el-form-item>
      <el-form-item label="课程名称">
        <el-input 
          v-model="searchParams.courseName" 
          placeholder="请输入课程名称"
        />
      </el-form-item>
      <el-form-item>
        <el-button 
          :icon="Search" 
          type="primary" 
          @click="loadData"
        >搜索</el-button>
        <el-button 
          :icon="RefreshRight" 
          @click="resetSearch"
        >重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作按钮 -->
    <div class="mb-4">
      <el-button 
        :icon="Plus" 
        type="primary" 
        @click="openDialog"
      >添加成绩</el-button>
      <el-button 
        :icon="Download" 
        @click="exportExcel"
      >导出 Excel 报表</el-button>
    </div>

    <!-- 数据表格 -->
    <el-table 
      :data="tableData" 
      stripe 
      row-key="id"
      v-loading="loading"
    >
      <el-table-column prop="studentName" label="学生姓名" width="150" />
      <el-table-column prop="courseName" label="课程名称" show-overflow-tooltip />
      <el-table-column prop="score" label="成绩" width="100" />
      <el-table-column prop="examDate" label="考试日期" width="200" />
      <el-table-column prop="createTime" label="创建时间" width="200" />
      <el-table-column fixed="right" width="180" label="操作">
        <template #default="scope">
          <el-button 
            :icon="Edit" 
            size="small" 
            @click="editRecord(scope.row)"
          >编辑</el-button>
          <el-button 
            :icon="DeleteFilled" 
            size="small" 
            type="danger" 
            plain
            @click="deleteRecord(scope.row.id)"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <el-pagination
      :total="total"
      :page-size="pageSize"
      :page-sizes="[5, 10, 15]"
      @current-change="handlePageChange"
      @size-change="handleSizeChange"
      layout="total, sizes, prev, pager, next, jumper"
      class="mt-4"
    />

    <!-- 统计图表 -->
    <div class="chart-container mt-4">
      <h2 class="mb-4">成绩统计图表</h2>
      <div id="barChart" class="chart-item"></div>
      <div id="lineChart" class="chart-item"></div>
      <div id="pieChart" class="chart-item"></div>
    </div>

    <!-- 编辑/添加对话框 -->
    <el-dialog 
      v-model="dialogVisible" 
      :title="dialogTitle"
    >
      <el-form 
        ref="formRef" 
        :model="formData" 
        :rules="rules"
        label-width="120px"
      >
        <el-form-item label="学生姓名" prop="studentName">
          <el-input v-model="formData.studentName" />
        </el-form-item>
        <el-form-item label="课程名称" prop="courseName">
          <el-input v-model="formData.courseName" />
        </el-form-item>
        <el-form-item label="成绩" prop="score">
          <el-input 
            v-model.number="formData.score" 
            type="number"
          />
        </el-form-item>
        <el-form-item label="考试日期" prop="examDate">
          <el-date-picker 
            v-model="formData.examDate" 
            type="date" 
            placeholder="选择考试日期"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { 
  onMounted, 
  ref, 
  reactive, 
  nextTick, 
  watch,
  onUnmounted
} from 'vue';
import { 
  ElMessageBox, 
  ElMessage,
  FormInstance
} from 'element-plus';
import { 
  DeleteFilled, 
  Plus, 
  Search, 
  RefreshRight, 
  Edit,
  Download
} from '@element-plus/icons-vue';
import * as echarts from 'echarts';
import * as XLSX from 'xlsx';

// 数据类型定义
type GradeModel = {
  id: number;
  studentName: string;
  courseName: string;
  score: number;
  examDate: string;
  createTime: string;
  updateTime: string;
};

// 状态管理
const searchParams = reactive({
  studentName: '',
  courseName: ''
});

const tableData = ref<GradeModel[]>([]);
const total = ref(0);
const pageSize = ref(10);
const currentPage = ref(1);
const loading = ref(false);
const dialogVisible = ref(false);
const formRef = ref<FormInstance>();
const formData = ref<GradeModel>({
  id: 0,
  studentName: '',
  courseName: '',
  score: 0,
  examDate: '',
  createTime: '',
  updateTime: ''
});
const dialogTitle = ref('');
const rules = reactive({
  studentName: [{ required: true, message: '请输入学生姓名', trigger: 'blur' }],
  courseName: [{ required: true, message: '请输入课程名称', trigger: 'blur' }],
  score: [
    { required: true, message: '请输入成绩', trigger: 'blur' },
    { type: 'number', min: 0, max: 100, message: '成绩必须在0-100之间', trigger: 'blur' }
  ],
  examDate: [{ required: true, message: '请选择考试日期', trigger: 'blur' }]
});

// 图表实例
let barChart: echarts.ECharts | null = null;
let lineChart: echarts.ECharts | null = null;
let pieChart: echarts.ECharts | null = null;

// 模拟数据
const mockData: GradeModel[] = [
  { id: 1, studentName: '张三', courseName: '数学', score: 85, examDate: '2024-01-01', createTime: '2024-01-01 00:00:00', updateTime: '2024-01-01 00:00:00' },
  { id: 2, studentName: '李四', courseName: '英语', score: 90, examDate: '2024-01-02', createTime: '2024-01-02 00:00:00', updateTime: '2024-01-02 00:00:00' },
  { id: 3, studentName: '王五', courseName: '语文', score: 88, examDate: '2024-01-03', createTime: '2024-01-03 00:00:00', updateTime: '2024-01-03 00:00:00' },
  { id: 4, studentName: '赵五', courseName: '数学', score: 88, examDate: '2024-01-03', createTime: '2024-01-03 00:00:00', updateTime: '2024-01-03 00:00:00' },
  { id: 5, studentName: '杜琦', courseName: '数学', score: 82, examDate: '2024-02-03', createTime: '2024-01-03 00:00:00', updateTime: '2024-01-03 00:00:00' },
  { id: 6, studentName: '邹双', courseName: '数学', score: 59, examDate: '2024-02-24', createTime: '2024-01-05 00:00:00', updateTime: '2024-01-06 00:00:00' },
  { id: 7, studentName: '邹丹', courseName: '英语', score: 83, examDate: '2024-02-08', createTime: '2024-01-03 00:00:00', updateTime: '2024-01-03 00:00:00' },
  { id: 8, studentName: '姚翔宇', courseName: '数学', score: 82, examDate: '2024-02-03', createTime: '2024-01-08 00:00:00', updateTime: '2024-01-10 00:00:00' },
  { id: 9, studentName: '邹建辉', courseName: '数学', score: 85, examDate: '2024-11-03', createTime: '2024-01-08 00:00:00', updateTime: '2024-01-10 00:00:00' },
];

// 初始化图表
const initCharts = () => {
  nextTick(() => {
    const barChartDom = document.getElementById('barChart') as HTMLDivElement;
    const lineChartDom = document.getElementById('lineChart') as HTMLDivElement;
    const pieChartDom = document.getElementById('pieChart') as HTMLDivElement;

    if (barChartDom) {
      barChart = echarts.init(barChartDom);
    }
    if (lineChartDom) {
      lineChart = echarts.init(lineChartDom);
    }
    if (pieChartDom) {
      pieChart = echarts.init(pieChartDom);
    }

    // 监听窗口大小变化
    window.addEventListener('resize', handleResize);
  });
};

// 处理窗口大小变化
const handleResize = () => {
  barChart?.resize();
  lineChart?.resize();
  pieChart?.resize();
};

// 更新图表数据
const updateCharts = () => {
  if (!barChart || !lineChart || !pieChart) return;

  // 柱状图配置
  const barOption = {
    title: {
      text: '学生成绩分布',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: tableData.value.map(item => item.studentName),
      axisLabel: {
        interval: 0,
        rotate: 30
      }
    },
    yAxis: {
      type: 'value',
      name: '分数',
      min: 0,
      max: 100
    },
    series: [{
      name: '成绩',
      type: 'bar',
      barWidth: '100%',
      data: tableData.value.map(item => item.score),
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#83bff6' },
          { offset: 0.5, color: '#188df0' },
          { offset: 1, color: '#188df0' }
        ])
      }
    }]
  };

  // 折线图配置
  const lineOption = {
    title: {
      text: '课程成绩趋势',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: tableData.value.map(item => item.courseName),
      boundaryGap: false
    },
    yAxis: {
      type: 'value',
      name: '分数',
       axisLabel: {
        formatter: '{value}'
      },
      min: 0,
      max: 100
    },
    series: [{
      name: '成绩',
      type: 'line',
       itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#83bff6' },
          { offset: 0.5, color: '#188df0' },
          { offset: 1, color: '#188df0' }
        ])
      },
      data: tableData.value.map(item => item.score),
      smooth: true,
      markPoint: {
        data: [
          { type: 'max', name: '最高分' },
          { type: 'min', name: '最低分' }
        ]
      }
    }]
  };

  // 饼图配置
  const pieOption = {
    title: {
      text: '成绩等级分布',
      left: 'center'
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [{
      name: '成绩等级',
      type: 'pie',
      radius: '50%',
      data: [
        { value: tableData.value.filter(item => item.score >= 90).length, name: '优秀(90-100)' },
        { value: tableData.value.filter(item => item.score >= 80 && item.score < 90).length, name: '良好(80-89)' },
        { value: tableData.value.filter(item => item.score >= 70 && item.score < 80).length, name: '中等(70-79)' },
        { value: tableData.value.filter(item => item.score >= 60 && item.score < 70).length, name: '及格(60-69)' },
        { value: tableData.value.filter(item => item.score < 60).length, name: '不及格(0-59)' }
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  };

  barChart.setOption(barOption as any);
  lineChart.setOption(lineOption as any);
  pieChart.setOption(pieOption as any);
};

// 数据加载函数
const loadData = (page?: number) => {
  loading.value = true;
  const current = page || currentPage.value;
  const start = (current - 1) * pageSize.value;
  const end = start + pageSize.value;
  
  // 搜索过滤
  let filteredData = mockData.filter(item => {
    const nameMatch = item.studentName.includes(searchParams.studentName);
    const courseMatch = item.courseName.includes(searchParams.courseName);
    return nameMatch && courseMatch;
  });

  total.value = filteredData.length;
  tableData.value = filteredData.slice(start, end);
  
  // 更新图表
  nextTick(() => updateCharts());
  
  loading.value = false;
};

// 分页处理
const handlePageChange = (page: number) => {
  currentPage.value = page;
  loadData(page);
};

const handleSizeChange = (size: number) => {
  pageSize.value = size;
  loadData();
};

// 对话框处理
const openDialog = (record?: GradeModel) => {
  dialogVisible.value = true;
  if (record) {
    formData.value = { ...record };
    dialogTitle.value = '编辑成绩';
  } else {
    const now = new Date().toISOString();
    formData.value = {
      id: Date.now(),
      studentName: '',
      courseName: '',
      score: 0,
      examDate: '',
      createTime: now,
      updateTime: now
    };
    dialogTitle.value = '添加成绩';
  }
};

const submitForm = async () => {
  if (!formRef.value) return;
  
  await formRef.value.validate((valid) => {
    if (valid) {
      const newRecord = { ...formData.value };
      const idx = mockData.findIndex(item => item.id === newRecord.id);
      newRecord.updateTime = new Date().toISOString();
      if (idx !== -1) {
        mockData[idx] = newRecord;
      } else {
        mockData.push(newRecord);
      }
      dialogVisible.value = false;
      loadData();
      ElMessage.success('操作成功');
    }
  });
};

// 编辑记录
const editRecord = (record: GradeModel) => {
  openDialog(record);
};

// 删除记录
const deleteRecord = (id: number) => {
  ElMessageBox.confirm('确认删除此成绩？', '提示', {
    type: 'warning'
  }).then(() => {
    const index = mockData.findIndex(item => item.id === id);
    if (index !== -1) {
      mockData.splice(index, 1);
      loadData();
      ElMessage.success('删除成功');
    }
  });
};

// 重置搜索
const resetSearch = () => {
  searchParams.studentName = '';
  searchParams.courseName = '';
  loadData(1);
};

// 导出Excel
const exportExcel = () => {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(mockData);
  XLSX.utils.book_append_sheet(wb, ws, '成绩数据');
  
  XLSX.writeFile(wb, `成绩报表_${new Date().toISOString().split('T')[0]}.xlsx`);
  ElMessage.success('导出成功');
};

// 组件挂载时初始化
onMounted(() => {
  initCharts();
  loadData();
});

// 组件卸载时清理
onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  barChart?.dispose();
  lineChart?.dispose();
  pieChart?.dispose();
});
</script>

<style scoped>
.container {
  padding: 20px;
}

.chart-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 20px;
}

.chart-item {
  height: 450px;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  padding: 20px;
  background: #fff;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.el-table {
  margin-top: 15px;
  border-radius: 8px;
  overflow: hidden;
}

.mb-4 {
  margin-bottom: 16px;
}

.mt-4 {
  margin-top: 16px;
}

/* 响应式布局 */
@media screen and (max-width: 768px) {
  .chart-container {
    grid-template-columns: 1fr;
  }
  
  .chart-item {
    height: 350px;
  }
}
</style>