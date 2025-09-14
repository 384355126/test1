<template>
  <table-manage>
    <!-- 搜索栏 -->
    <template #search>
      <el-form-item label="学生姓名">
        <el-input
            placeholder="请输入学生姓名"
            v-model:model-value="pageParam.searchObject.studentName"
        />
      </el-form-item>

      <el-form-item label="所属班级">
        <el-input
            placeholder="请输入班级名称"
            v-model:model-value="pageParam.searchObject.className"
        />
      </el-form-item>

      <el-form-item>
        <el-button
            :icon="Search"
            type="primary"
            @click="loadTableData"
        >搜索</el-button>

        <el-button
            :icon="RefreshRight"
            @click="resetSearchForm"
        >重置</el-button>
      </el-form-item>
    </template>

    <!-- 操作栏 -->
    <template #operate>
      <el-button
          :icon="Plus"
          type="primary"
          @click="onAdd"
      >添加学生</el-button>
      <el-button
          :icon="Connection"
          type="success"
          @click="handleCommunication"
          class="communication-btn"
          :loading="communicationLoading"
      >
        <span class="btn-text">通信接口</span>
        <span class="btn-glow"></span>
      </el-button>
    </template>

    <!-- 表格视图 -->
    <template #default>
      <el-table
          stripe
          row-key="id"
          :data="pageVo.records"
      >
        <el-table-column
            prop="studentName"
            label="学生姓名"
            width="150"
        />

        <el-table-column
            prop="className"
            label="所属班级"
            show-overflow-tooltip
        />

        <el-table-column
            prop="gender"
            label="性别"
            width="80"
        >
          <template #default="scope">
            {{ scope.row.gender === 'male' ? '男' : '女' }}
          </template>
        </el-table-column>

        <el-table-column
            prop="birthday"
            label="出生日期"
            width="200"
        >
          <template #default="scope">
            {{ scope.row.birthday || '未填写' }}
          </template>
        </el-table-column>

        <el-table-column
            prop="createTime"
            label="注册时间"
            width="200"
        />

        <!-- 操作列 -->
        <el-table-column
            fixed="right"
            width="180"
            label="操作"
        >
          <template #default="scope">
            <el-button
                :icon="Edit"
                size="small"
                @click="onEdit(scope.row)"
            >编辑</el-button>

            <el-button
                :icon="DeleteFilled"
                size="small"
                plain
                type="danger"
                @click="onRemove(scope.row)"
            >删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </template>

    <!-- 分页栏 -->
    <template #page>
      <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="pageVo.total"
          :page-size="pageVo.pageSize"
          :page-sizes="[10, 20, 30]"
          @current-change="onPageChange"
          @size-change="onSizeChange"
      />
    </template>

    <!-- 编辑对话框 -->
    <template #form>
      <el-dialog
          v-model="dialogFormVisible"
          :title="`${editForm.id ? '编辑' : '添加'}学生信息`"
      >
        <el-form
            ref="sttFormRef"
            label-width="120px"
            :model="editForm"
            :rules="rules"
        >
          <el-form-item
              prop="studentName"
              label="学生姓名"
          >
            <el-input
                v-model="editForm.studentName"
            />
          </el-form-item>

          <el-form-item
              prop="className"
              label="所属班级"
          >
            <el-input
                v-model="editForm.className"
            />
          </el-form-item>

          <el-form-item
              prop="gender"
              label="性别"
          >
            <el-radio-group v-model="editForm.gender">
              <el-radio label="male">男</el-radio>
              <el-radio label="female">女</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item
              prop="birthday"
              label="出生日期"
          >
            <el-date-picker
                v-model="editForm.birthday"
                type="date"
                placeholder="选择出生日期"
            />
          </el-form-item>
        </el-form>

        <template #footer>
          <span class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取消</el-button>
            <el-button
                type="primary"
                @click="doUpdate(sttFormRef)"
            >确认</el-button>
          </span>
        </template>
      </el-dialog>
    </template>
  </table-manage>
</template>

<script setup lang="ts">
import { onMounted, ref, reactive, nextTick } from "vue";
import TableManage from "@/components/container/TableManage.vue";
import { ElForm } from "element-plus/es";
import { ElMessageBox, ElMessage } from "element-plus";
import { DeleteFilled, Plus, Search, RefreshRight, Edit, Connection } from "@element-plus/icons-vue";

// 数据类型定义
type StudentModel = {
  id: number;
  studentName: string;
  className: string;
  gender: 'male' | 'female';
  birthday: string | null;
  createTime: string;
  updateTime: string;
};

type PageParam = {
  pageNo: number;
  pageSize: number;
  searchObject: {
    studentName: string;
    className: string;
  };
};

type PageVO = {
  pageNo: number;
  pageSize: number;
  total: number;
  records: StudentModel[];
};

type FormInstance = InstanceType<typeof ElForm>;
const sttFormRef = ref<FormInstance>();

// 状态管理
const pageParam = ref<PageParam>({
  pageNo: 1,
  pageSize: 10,
  searchObject: {}
});

const editForm = ref<StudentModel>({} as StudentModel);
const loading = ref<boolean>(false);
const dialogFormVisible = ref<boolean>(false);
const pageVo = ref<PageVO>({
  pageNo: 1,
  pageSize: 10,
  total: 0,
  records: []
});

// 表单校验规则
const rules = reactive({
  studentName: [
    { required: true, min: 2, max: 20, message: "姓名长度需在2-20字之间", trigger: "blur" }
  ],
  className: [
    { required: true, min: 2, max: 30, message: "班级名称长度需在2-30字之间", trigger: "blur" }
  ],
  gender: [
    { required: true, message: "请选择性别", trigger: "change" }
  ]
});

// 添加通信加载状态
const communicationLoading = ref(false);

// 模拟数据
const mockData: StudentModel[] = [
  {
    id: 1,
    studentName: "张三",
    courseName: "数学",
    className: "计算机科学与技术1班",
    score: 85,
    examDate: "2024-01-01",
    createTime: "2024-01-01 00:00:00",
    updateTime: "2024-01-01 00:00:00",
  },
  {
    id: 2,
    studentName: "李四",
    courseName: "英语",
    className: "计算机科学与技术1班",
    score: 90,
    examDate: "2024-01-02",
    createTime: "2024-01-02 00:00:00",
    updateTime: "2024-01-02 00:00:00",
  },
  {
    id: 3,
    studentName: "王五",
    courseName: "语文",
    className: "计算机科学与技术1班",
    score: 88,
    examDate: "2024-01-03",
    createTime: "2024-01-03 00:00:00",
    updateTime: "2024-01-03 00:00:00",
  },
  {
    id: 4,
    studentName: "赵五",
    courseName: "数学",
    className: "计算机科学与技术1班",
    score: 88,
    examDate: "2024-01-03",
    createTime: "2024-01-03 00:00:00",
    updateTime: "2024-01-03 00:00:00",
  },
  {
    id: 5,
    studentName: "杜琦",
    courseName: "数学",
    className: "计算机科学与技术1班",
    score: 82,
    examDate: "2024-02-03",
    createTime: "2024-01-03 00:00:00",
    updateTime: "2024-01-03 00:00:00",
  },
  {
    id: 6,
    studentName: "邹双",
    courseName: "数学",
    className: "计算机科学与技术1班",
    score: 59,
    examDate: "2024-02-24",
    createTime: "2024-01-05 00:00:00",
    updateTime: "2024-01-06 00:00:00",
  },
  {
    id: 7,
    studentName: "邹丹",
    courseName: "英语",
    className: "计算机科学与技术2班",
    score: 83,
    examDate: "2024-02-08",
    createTime: "2024-01-03 00:00:00",
    updateTime: "2024-01-03 00:00:00",
  },
  {
    id: 8,
    studentName: "姚翔宇",
    courseName: "数学",
    className: "计算机科学与技术2班",
    score: 82,
    examDate: "2024-02-03",
    createTime: "2024-01-08 00:00:00",
    updateTime: "2024-01-10 00:00:00",
  },
  {
    id: 8,
    studentName: "邹建辉",
    courseName: "数学",
    className: "计算机科学与技术2班",
    score: 85,
    examDate: "2024-11-03",
    createTime: "2024-01-08 00:00:00",
    updateTime: "2024-01-10 00:00:00",
  }
];

// 模拟接口函数
const listByPage = (param: PageParam): Promise<PageVO> => {
  const { pageNo, pageSize, searchObject } = param;
  let filteredData = mockData;

  // 搜索过滤
  if (searchObject.studentName) {
    filteredData = filteredData.filter(item =>
        item.studentName.includes(searchObject.studentName)
    );
  }

  if (searchObject.className) {
    filteredData = filteredData.filter(item =>
        item.className.includes(searchObject.className)
    );
  }

  // 分页处理
  const startIndex = (pageNo - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        pageNo,
        pageSize,
        total: filteredData.length,
        records: filteredData.slice(startIndex, endIndex)
      });
    }, 500);
  });
};

const addStudent = (student: StudentModel): Promise<StudentModel> => {
  return new Promise(resolve => {
    setTimeout(() => {
      student.id = Date.now();
      student.createTime = new Date().toISOString();
      mockData.push(student);
      resolve(student);
    }, 500);
  });
};

const updateStudent = (student: StudentModel): Promise<StudentModel> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const index = mockData.findIndex(item => item.id === student.id);
      if (index > -1) {
        mockData.splice(index, 1, student);
      }
      resolve(student);
    }, 500);
  });
};

const deleteStudent = (ids: number[]): Promise<void> => {
  return new Promise(resolve => {
    setTimeout(() => {
      mockData.forEach((item, index) => {
        if (ids.includes(item.id)) {
          mockData.splice(index, 1);
        }
      });
      resolve();
    }, 500);
  });
};

// 模拟通信函数
const mockCommunication = (data: StudentModel[]): Promise<any> => {
  return new Promise((resolve) => {
    // 模拟网络延迟
    setTimeout(() => {
      // 模拟数据处理
      const processedData = data.map(item => ({
        ...item,
        status: 'processed',
        timestamp: new Date().toISOString()
      }));

      // 模拟返回结果
      resolve({
        code: 200,
        message: '通信成功',
        data: processedData,
        statistics: {
          totalRecords: data.length,
          totalStudents: data.length,
          classDistribution: data.reduce((acc, curr) => {
            acc[curr.className] = (acc[curr.className] || 0) + 1;
            return acc;
          }, {})
        }
      });
    }, 1500);
  });
};

// 通信处理函数
const handleCommunication = () => {
  communicationLoading.value = true;
  // 获取当前表格数据
  const studentData = pageVo.value.records;

  // 使用模拟通信函数
  mockCommunication(studentData)
      .then(response => {
        ElMessage.success('数据通信成功');
        // 显示统计信息
        ElMessage({
          message: `通信成功！\n总学生数: ${response.statistics.totalStudents}\n班级分布: ${Object.entries(response.statistics.classDistribution).map(([className, count]) => `${className}: ${count}人`).join('\n')}`,
          type: 'success',
          duration: 5000,
          showClose: true
        });
        console.log('通信返回数据:', response);
      })
      .catch(error => {
        ElMessage.error('通信失败: ' + error.message);
      })
      .finally(() => {
        communicationLoading.value = false;
      });
};

// 生命周期钩子
onMounted(() => {
  loadTableData();
});

// 业务逻辑函数
const loadTableData = () => {
  loading.value = true;
  listByPage(pageParam.value).then(data => {
    pageVo.value = data;
    loading.value = false;
  });
};

const onAdd = () => {
  dialogFormVisible.value = true;
  editForm.value = {
    gender: 'male', // 默认性别
    birthday: null
  } as StudentModel;
};

const onEdit = (row: StudentModel) => {
  editForm.value = { ...row };
  dialogFormVisible.value = true;
};

const onRemove = (row: StudentModel) => {
  ElMessageBox.confirm("确认删除此学生？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning"
  }).then(() => {
    deleteStudent([row.id]).then(() => {
      loadTableData();
    });
  });
};

const onPageChange = (currentPage: number) => {
  pageParam.value.pageNo = currentPage;
  nextTick(() => loadTableData());
};

const onSizeChange = (size: number) => {
  pageParam.value.pageSize = size;
  nextTick(() => loadTableData());
};

const doUpdate = (formEl: FormInstance) => {
  formEl.validate(valid => {
    if (valid) {
      const formData = editForm.value;
      formData.updateTime = new Date().toISOString();

      if (!formData.id) {
        addStudent(formData).then(() => {
          dialogFormVisible.value = false;
          loadTableData();
        });
      } else {
        updateStudent(formData).then(() => {
          dialogFormVisible.value = false;
          loadTableData();
        });
      }
    }
  });
};

const resetSearchForm = () => {
  pageParam.value.searchObject = {
    studentName: '',
    className: ''
  };
  loadTableData();
};
</script>

<style scoped>
/* 可根据需要添加自定义样式 */
.el-radio-group {
  display: flex;
  gap: 10px;
}

/* 通信按钮样式 */
.communication-btn {
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  background: linear-gradient(135deg, #67C23A, #85CE61);
  border: none;
  box-shadow: 0 4px 15px rgba(103, 194, 58, 0.2);
  padding: 8px 20px;
  font-size: 14px;
  height: 32px;
  border-radius: 4px;
  color: white;
  font-weight: 500;
  letter-spacing: 0.5px;
}

.communication-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(103, 194, 58, 0.3);
  background: linear-gradient(135deg, #85CE61, #67C23A);
}

.communication-btn:active {
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(103, 194, 58, 0.2);
}

.communication-btn .btn-text {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.communication-btn .el-icon {
  font-size: 16px;
  transition: all 0.4s ease;
  margin-right: 4px;
}

.communication-btn:hover .el-icon {
  transform: rotate(180deg) scale(1.1);
}

.btn-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg,
  rgba(255, 255, 255, 0.1),
  rgba(255, 255, 255, 0.2),
  rgba(255, 255, 255, 0.1)
  );
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
}

.communication-btn:hover .btn-glow {
  opacity: 1;
}

.communication-btn::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.1) 0%,
      transparent 70%
  );
  transform: scale(0);
  transition: transform 0.6s ease;
  pointer-events: none;
}

.communication-btn:hover::before {
  transform: scale(1);
}

.communication-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

/* 加载动画样式 */
.communication-btn.is-loading {
  background: linear-gradient(135deg, #67C23A, #85CE61);
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 4px 15px rgba(103, 194, 58, 0.2);
  }
  50% {
    box-shadow: 0 4px 25px rgba(103, 194, 58, 0.4);
  }
  100% {
    box-shadow: 0 4px 15px rgba(103, 194, 58, 0.2);
  }
}
</style>