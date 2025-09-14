package net.cocotea.admin.api.system.service;

import cn.hutool.core.convert.Convert;
import com.sagframe.sagacity.sqltoy.plus.conditions.Wrappers;
import com.sagframe.sagacity.sqltoy.plus.conditions.query.LambdaQueryWrapper;
import com.sagframe.sagacity.sqltoy.plus.dao.SqlToyHelperDao;
import lombok.RequiredArgsConstructor;
import net.cocotea.admin.api.system.model.dto.SysDictionaryAddDTO;
import net.cocotea.admin.api.system.model.dto.SysLoginUserUpdateDTO;
import net.cocotea.admin.api.system.model.dto.SysUserPageDTO;
import net.cocotea.admin.api.system.model.po.Xueshen;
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
public class XueshenService {

    private final SqlToyHelperDao sqlToyHelperDao;

    public boolean addXueshen (Xueshen  xueshen) {
        Xueshen entity = sqlToyHelperDao.convertType(xueshen, Xueshen.class);
        Object o = sqlToyHelperDao.save(entity);
        return o != null;
    }

    public ApiPage<Xueshen> listByPage(Xueshen xueshen) {
        // 系统用户查询条件
        LambdaQueryWrapper<Xueshen> userWrapper = Wrappers.lambdaWrapper(Xueshen.class)
                .select()
                .like(Xueshen::getStudentName, xueshen.getStudentName())
                .like(Xueshen::getClassName, xueshen.getClassName())
                .orderByDesc(Xueshen::getId);
        Page<Xueshen> page = sqlToyHelperDao.findPage(userWrapper, new Page<>(xueshen.getPageSize(), xueshen.getPageNo()));
        List<Xueshen> voList = new ArrayList<>(page.getRows().size());
        page.getRows().forEach(row -> {
            Xueshen vo = Convert.convert(Xueshen.class, row);
            voList.add(vo);
        });
        return ApiPage.rest(page, voList);
    }

    public boolean deleteBatch(List<BigInteger> idList) {
        if (idList != null) {
            sqlToyHelperDao.deleteByIds(Xueshen.class, idList);
        }
        return true;
    }

    public boolean update (Xueshen xueshen) {
        Xueshen entity = Convert.convert(Xueshen.class, xueshen);
        return sqlToyHelperDao.update(entity) > 0;
    }

}
