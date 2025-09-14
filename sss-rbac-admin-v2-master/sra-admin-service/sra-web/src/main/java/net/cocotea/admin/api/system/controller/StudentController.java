package net.cocotea.admin.api.system.controller;

import cn.dev33.satoken.annotation.SaCheckRole;
import cn.dev33.satoken.annotation.SaMode;
import jakarta.annotation.Resource;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import net.cocotea.admin.api.system.model.dto.SysLoginUserUpdateDTO;
import net.cocotea.admin.api.system.model.dto.SysUserPageDTO;
import net.cocotea.admin.api.system.model.po.Student;
import net.cocotea.admin.api.system.model.vo.SysOverviewVO;
import net.cocotea.admin.api.system.model.vo.SysUserVO;
import net.cocotea.admin.api.system.model.vo.SystemInfoVO;
import net.cocotea.admin.api.system.service.StudentService;
import net.cocotea.admin.api.system.service.SysDashboardService;
import net.cocotea.admin.common.model.ApiPage;
import net.cocotea.admin.common.model.ApiResult;
import net.cocotea.admin.common.model.BusinessException;
import org.sagacity.sqltoy.utils.StringUtil;
import org.springframework.web.bind.annotation.*;

import java.math.BigInteger;
import java.text.SimpleDateFormat;
import java.util.List;

/**
 * 系统仪表盘接口
 *
 * @author CoCoTea
 * @version 2.0.0
 */
@RestController
@RequestMapping("/students")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService service;

    /**
     * 新增学生成绩
     */
    @RequestMapping("/add")
    public ApiResult<String> addStudent (@RequestBody Student student) {
        if (StringUtil.isNotBlank(student.getBirthday())) {
            String dateStr = student.getBirthday().substring(0, 10);
            student.setBirthday(dateStr);
        }
        service.addStudent(student);
        return ApiResult.ok("新增成功");
    }

    /**
     * 分页查询学生成绩
     */
    @PostMapping("/page")
    public ApiResult<ApiPage<Student>> listByPage(@Valid @RequestBody Student student) throws BusinessException {
        ApiPage<Student> list = service.listByPage(student);
        return ApiResult.ok(list);
    }

    /**
     * 删除成绩
     */
    @RequestMapping("/deleteBatch/{ids}")
    public ApiResult<Boolean> deleteBatch(@PathVariable("ids") List<BigInteger> idList) throws BusinessException {
        boolean b = service.deleteBatch(idList);
        return ApiResult.ok(b);
    }

    /**
     * 修改生成绩
     */
    @RequestMapping("/update")
    public ApiResult<Boolean> update(@RequestBody Student student) {
        boolean b = service.update(student);
        return ApiResult.ok(b);
    }

}
