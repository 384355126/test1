<template>
  <table-manage>
    <!-- 搜索栏 -->
    <template #search>
      <el-form-item label="教师姓名">
        <el-input 
          placeholder="请输入教师姓名" 
          v-model:model-value="pageParam.searchObject.teacherName" 
        />
      </el-form-item>
      <el-form-item label="所属学科">
        <el-input 
          placeholder="请输入所属学科" 
          v-model:model-value="pageParam.searchObject.subject" 
        />
      </el-form-item>
      <el-form-item label="职称">
        <el-input 
          placeholder="请输入职称" 
          v-model:model-value="pageParam.searchObject.title" 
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
      >添加教师</el-button>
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
        :loading="loading"
      >
        <el-table-column 
          prop="teacherName" 
          label="教师姓名" 
          width="150" 
        />
        <el-table-column 
          prop="subject" 
          label="所属学科" 
          show-overflow-tooltip 
          width="120"
        />
        <el-table-column 
          prop="title" 
          label="职称" 
          width="100" 
        />
        <el-table-column 
          prop="workYears" 
          label="教龄" 
          width="80" 
        />
        <el-table-column 
          prop="email" 
          label="电子邮箱" 
          show-overflow-tooltip 
          width="200"
        />
        <el-table-column 
          prop="createTime" 
          label="入职时间" 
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

    <!-- 分页 -->
    <template #page>
      <el-pagination
        background
        layout="total, sizes, prev, pager, next, jumper"
        :total="pageVo.total"
        :page-size="pageVo.pageSize"
        :page-sizes="[5, 10, 15, 20]"
        @current-change="onPageChange"
        @size-change="onSizeChange"
      />
    </template>

    <!-- 编辑对话框 -->
    <template #form>
      <el-dialog 
        v-model="dialogFormVisible" 
        :title="`${editForm.id ? '编辑' : '添加'}教师信息`"
      >
        <el-form 
          ref="teacherFormRef" 
          label-width="120px" 
          :model="editForm" 
          :rules="rules"
        >
          <el-form-item 
            prop="teacherName" 
            label="教师姓名"
          >
            <el-input v-model="editForm.teacherName" />
          </el-form-item>
          <el-form-item 
            prop="subject" 
            label="所属学科"
          >
            <el-input v-model="editForm.subject" />
          </el-form-item>
          <el-form-item 
            prop="title" 
            label="职称"
          >
            <el-input v-model="editForm.title" />
          </el-form-item>
          <el-form-item 
            prop="workYears" 
            label="教龄"
          >
            <el-input 
              v-model.number="editForm.workYears" 
              type="number" 
              placeholder="请输入教龄"
            />
          </el-form-item>
          <el-form-item 
            prop="email" 
            label="电子邮箱"
          >
            <el-input 
              v-model="editForm.email" 
              type="email" 
              placeholder="请输入电子邮箱"
            />
          </el-form-item>
        </el-form>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取消</el-button>
            <el-button 
              type="primary" 
              @click="doUpdate(teacherFormRef)"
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
type TeacherModel = {
  id: number;
  teacherName: string;
  subject: string;
  title: string;
  workYears: number;
  email: string;
  createTime: string;
};

type PageParam = {
  pageNo: number;
  pageSize: number;
  searchObject: {
    teacherName: string;
    subject: string;
    title: string;
  };
};

type PageVO = {
  pageNo: number;
  pageSize: number;
  total: number;
  records: TeacherModel[];
};

type FormInstance = InstanceType<typeof ElForm>;
const teacherFormRef = ref<FormInstance>();

// 状态管理
const pageParam = ref<PageParam>({ 
  pageNo: 1, 
  pageSize: 10, 
  searchObject: {
    teacherName: '',
    subject: '',
    title: ''
  } 
});
const editForm = ref<Partial<TeacherModel>>({});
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
  teacherName: [{ required: true, min: 2, max: 20, message: "姓名需2-20字", trigger: "blur" }],
  subject: [{ required: true, message: "请填写所属学科", trigger: "blur" }],
  workYears: [{ required: true, type: 'number', message: "请填写教龄", trigger: "blur" }],
  email: [{ required: true, type: "email", message: "邮箱格式错误", trigger: "blur" }],
});

// 添加通信加载状态
const communicationLoading = ref(false);

// 模拟数据
const mockData: TeacherModel[] = [
  {
    id: 1,
    teacherName: "王老师",
    subject: "数学",
    title: "高级教师",
    workYears: 15,
    email: "wang@example.com",
    createTime: "2020-01-01",
  },
  {
    id: 2,
    teacherName: "李老师",
    subject: "英语",
    title: "一级教师",
    workYears: 8,
    email: "li@example.com",
    createTime: "2022-03-15",
  },
  {
    id: 3,
    teacherName: "张老师",
    subject: "语文",
    title: "特级教师",
    workYears: 20,
    email: "zhang@example.com",
    createTime: "2018-09-01",
  },
];

// 模拟接口函数
const listByPage = (param: PageParam): Promise<PageVO> => {
  const { pageNo, pageSize, searchObject } = param;
  console.log('Search params:', searchObject); // 添加日志输出
  
  let filteredData = mockData.filter(item => {
    return (
      (!searchObject.teacherName || item.teacherName.includes(searchObject.teacherName)) &&
      (!searchObject.subject || item.subject.includes(searchObject.subject)) &&
      (!searchObject.title || item.title.includes(searchObject.title))
    );
  });

  const startIndex = (pageNo - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  return new Promise(resolve => {
    setTimeout(() => {
      console.log('Filtered data:', filteredData); // 添加日志输出
      resolve({
        pageNo,
        pageSize,
        total: filteredData.length,
        records: filteredData.slice(startIndex, endIndex),
      });
    }, 500);
  });
};

const addTeacher = (teacher: Partial<TeacherModel>): Promise<TeacherModel> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const newTeacher = {
        ...teacher,
        id: Date.now(),
        createTime: new Date().toISOString().split('T')[0]
      } as TeacherModel;
      mockData.push(newTeacher);
      resolve(newTeacher);
      ElMessage.success('添加成功');
    }, 500);
  });
};

const updateTeacher = (teacher: Partial<TeacherModel>): Promise<TeacherModel> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const index = mockData.findIndex(item => item.id === teacher.id);
      if (index > -1) {
        mockData.splice(index, 1, { ...mockData[index], ...teacher });
        resolve(mockData[index] as TeacherModel);
        ElMessage.success('更新成功');
      } else {
        throw new Error('教师信息不存在');
      }
    }, 500);
  });
};

const deleteTeacher = (ids: number[]): Promise<void> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const initialLength = mockData.length;
      mockData.forEach((item, index) => {
        if (ids.includes(item.id)) {
          mockData.splice(index, 1);
        }
      });
      
      if (initialLength !== mockData.length) {
        resolve();
        ElMessage.success('删除成功');
      } else {
        reject(new Error('删除失败，未找到对应记录'));
      }
    }, 500);
  });
};

// 生命周期钩子
onMounted(() => {
  console.log('Component mounted, loading table data...'); // 添加日志输出
  loadTableData();
});

// 表格数据加载
const loadTableData = () => {
  console.log('Loading table data with params:', pageParam.value); // 添加日志输出
  loading.value = true;
  listByPage(pageParam.value).then(data => {
    console.log('Table data loaded:', data); // 添加日志输出
    pageVo.value = data;
    loading.value = false;
  }).catch(error => {
    console.error('Error loading table data:', error); // 添加错误处理
    loading.value = false;
    ElMessage.error('加载数据失败: ' + error.message);
  });
};

// 分页处理
const onPageChange = (currentPage: number) => {
  pageParam.value.pageNo = currentPage;
  nextTick(() => loadTableData());
};

const onSizeChange = (size: number) => {
  pageParam.value.pageSize = size;
  nextTick(() => loadTableData());
};

// 编辑/新增处理
const onEdit = (row: TeacherModel) => {
  editForm.value = { ...row };
  dialogFormVisible.value = true;
};

const onAdd = () => {
  editForm.value = {};
  dialogFormVisible.value = true;
};

// 删除处理
const onRemove = (row: TeacherModel) => {
  ElMessageBox.confirm("确认删除此教师信息?", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(() => {
    deleteTeacher([row.id]).then(() => {
      loadTableData();
    }).catch(error => {
      ElMessage.error('删除失败: ' + error.message);
    });
  });
};

// 表单提交
const doUpdate = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  
  formEl.validate(valid => {
    if (valid) {
      if (!editForm.value.id) {
        addTeacher(editForm.value as TeacherModel).then(() => {
          loadTableData();
          dialogFormVisible.value = false;
        }).catch(error => {
          ElMessage.error('添加失败: ' + error.message);
        });
      } else {
        updateTeacher(editForm.value as TeacherModel).then(() => {
          loadTableData();
          dialogFormVisible.value = false;
        }).catch(error => {
          ElMessage.error('更新失败: ' + error.message);
        });
      }
    }
  });
};

// 重置搜索
const resetSearchForm = () => {
  pageParam.value.searchObject = {
    teacherName: "",
    subject: "",
    title: "",
  };
  loadTableData();
};

// 模拟通信函数
const mockCommunication = (data: TeacherModel[]): Promise<any> => {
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
          totalTeachers: data.length,
          subjectDistribution: data.reduce((acc, curr) => {
            acc[curr.subject] = (acc[curr.subject] || 0) + 1;
            return acc;
          }, {}),
          titleDistribution: data.reduce((acc, curr) => {
            acc[curr.title] = (acc[curr.title] || 0) + 1;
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
  const teacherData = pageVo.value.records;
  
  // 使用模拟通信函数
  mockCommunication(teacherData)
    .then(response => {
      ElMessage.success('数据通信成功');
      // 显示统计信息
      ElMessage({
        message: `通信成功！\n总教师数: ${response.statistics.totalTeachers}\n学科分布: ${Object.entries(response.statistics.subjectDistribution).map(([subject, count]) => `${subject}: ${count}人`).join('\n')}\n职称分布: ${Object.entries(response.statistics.titleDistribution).map(([title, count]) => `${title}: ${count}人`).join('\n')}`,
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
</script>

<style scoped>
/* 现有样式 */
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