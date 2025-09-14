package net.cocotea.admin.api.system.service;

import cn.hutool.core.convert.Convert;
import com.sagframe.sagacity.sqltoy.plus.conditions.Wrappers;
import com.sagframe.sagacity.sqltoy.plus.conditions.query.LambdaQueryWrapper;
import com.sagframe.sagacity.sqltoy.plus.dao.SqlToyHelperDao;
import lombok.RequiredArgsConstructor;
import net.cocotea.admin.api.system.model.dto.SysDictionaryAddDTO;
import net.cocotea.admin.api.system.model.dto.SysLoginUserUpdateDTO;
import net.cocotea.admin.api.system.model.dto.SysUserPageDTO;
import net.cocotea.admin.api.system.model.po.Student;
import net.cocotea.admin.api.system.model.po.SysDictionary;
import net.cocotea.admin.api.system.model.po.SysUser;
import net.cocotea.admin.api.system.model.vo.SysUserVO;
import net.cocotea.admin.common.enums.IsEnum;
import net.cocotea.admin.common.model.ApiPage;
import net.cocotea.admin.util.LoginUtils;
import org.sagacity.sqltoy.model.Page;
import org.springframework.stereotype.Service;

import java.math.BigInteger;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final SqlToyHelperDao sqlToyHelperDao;

    public boolean addStudent (Student student) {
        Student entity = sqlToyHelperDao.convertType(student, Student.class);
        Object o = sqlToyHelperDao.save(entity);
        return o != null;
    }

    public ApiPage<Student> listByPage(Student student) {
        // 系统用户查询条件
        LambdaQueryWrapper<Student> userWrapper = Wrappers.lambdaWrapper(Student.class)
                .select()
                .like(Student::getStudentName, student.getStudentName())
                .like(Student::getClassName, student.getClassName())
                .orderByDesc(Student::getId);
        Page<Student> page = sqlToyHelperDao.findPage(userWrapper, new Page<>(student.getPageSize(), student.getPageNo()));
        List<Student> voList = new ArrayList<>(page.getRows().size());
        page.getRows().forEach(row -> {
            Student vo = Convert.convert(Student.class, row);
            voList.add(vo);
        });
        return ApiPage.rest(page, voList);
    }

    public boolean deleteBatch(List<BigInteger> idList) {
        if (idList != null) {
            sqlToyHelperDao.deleteByIds(Student.class, idList);
        }
        return true;
    }

    public boolean update (Student student) {
        Student entity = Convert.convert(Student.class, student);
        return sqlToyHelperDao.update(entity) > 0;
    }

}
