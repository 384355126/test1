let api = [];
api.push({
    alias: 'api',
    order: '1',
    desc: '系统角色管理接口',
    link: '系统角色管理接口',
    list: []
})
api[0].list.push({
    order: '1',
    methodId: '0f7dba086398d81ea4a7a949e0f959ac',
    desc: '新增角色',
});
api[0].list.push({
    order: '2',
    methodId: '3ccadd65669eb3e102f6ee003b738818',
    desc: '更新角色信息',
});
api[0].list.push({
    order: '3',
    methodId: 'b455fde9cc0f1971a7489de155958d19',
    desc: '删除角色',
});
api[0].list.push({
    order: '4',
    methodId: 'c7875174f965059119f1a488c5bce15d',
    desc: '批量删除角色',
});
api[0].list.push({
    order: '5',
    methodId: 'e0b3a32be4d14f1c9556be264e3da71a',
    desc: '给角色赋予权限',
});
api[0].list.push({
    order: '6',
    methodId: 'd416d55aab26141854a55e052b22c7bb',
    desc: '分页查询角色',
});
api.push({
    alias: 'SysLogController',
    order: '2',
    desc: '系统用户访问日志接口',
    link: '系统用户访问日志接口',
    list: []
})
api[1].list.push({
    order: '1',
    methodId: 'c57a1736186edefe678bdf40ab2d98ec',
    desc: '列表分页查询',
});
api[1].list.push({
    order: '2',
    methodId: '22cc67b763c195e15f4944e38d41a2ab',
    desc: '批量删除',
});
api.push({
    alias: 'SysFileController',
    order: '3',
    desc: '系统文件管理接口',
    link: '系统文件管理接口',
    list: []
})
api[2].list.push({
    order: '1',
    methodId: 'de0d9bb3b6e4c789dd2a85287faca9df',
    desc: '系统文件上传',
});
api[2].list.push({
    order: '2',
    methodId: 'fe63e4b44d87c63c35061f1598687f85',
    desc: '系统文件下载',
});
api[2].list.push({
    order: '3',
    methodId: '31d42fd12f8a51aa845c3b81e7eb964d',
    desc: '系统文件批量删除',
});
api[2].list.push({
    order: '4',
    methodId: '3ef01379ebd58d1b9d3d55746270ef34',
    desc: '系统文件信息更新',
});
api[2].list.push({
    order: '5',
    methodId: 'd54e46deaa523c8ca4bc7dcbf94918aa',
    desc: '系统文件分页列表',
});
api[2].list.push({
    order: '6',
    methodId: '0b33d27d033d76981c88c441758a2ce8',
    desc: '系统回收站文件分页列表',
});
api[2].list.push({
    order: '7',
    methodId: '1ba168d8ad868f4f182d4bbd5637e801',
    desc: '系统回收站文件批量删除',
});
api[2].list.push({
    order: '8',
    methodId: '00d80bed279edd8a5b233ee9dec0003b',
    desc: '系统回收站文件批量恢复',
});
api[2].list.push({
    order: '9',
    methodId: '2463f2105498b3a09a216c3be3f1d5cf',
    desc: '系统用户头像上传',
});
api[2].list.push({
    order: '10',
    methodId: 'c65625516896e6d79be0318969675303',
    desc: '系统用户头像文件获取',
});
api.push({
    alias: 'SysDictionaryController',
    order: '4',
    desc: '系统字典管理接口',
    link: '系统字典管理接口',
    list: []
})
api[3].list.push({
    order: '1',
    methodId: '1c3be2a0dfc8d56aa547b1b1789b17c1',
    desc: '新增字典',
});
api[3].list.push({
    order: '2',
    methodId: '9080980887913da701331ac591b1781d',
    desc: '批量删除',
});
api[3].list.push({
    order: '3',
    methodId: '1f4fdb53786715855a3cdd773be855ce',
    desc: '更新字典信息',
});
api[3].list.push({
    order: '4',
    methodId: 'a222d4b722e30280aac2fe5416fae3fc',
    desc: '获取字典树形列表',
});
api.push({
    alias: 'SysThemeController',
    order: '5',
    desc: '系统主题接口',
    link: '系统主题接口',
    list: []
})
api[4].list.push({
    order: '1',
    methodId: 'f3e8939bc1fa405fb79d754fda265eea',
    desc: '更新用户主题信息',
});
api[4].list.push({
    order: '2',
    methodId: '2228192eeeb16b00388087a4d6ac2a5e',
    desc: '获取用户主题信息',
});
api.push({
    alias: 'SysMenuController',
    order: '6',
    desc: '系统菜单或权限管理接口',
    link: '系统菜单或权限管理接口',
    list: []
})
api[5].list.push({
    order: '1',
    methodId: 'efe1a197efb0b9d9b6b396495df2ed12',
    desc: '新增菜单或权限',
});
api[5].list.push({
    order: '2',
    methodId: 'e57950876ff373d63bcda82bc5c43351',
    desc: '批量删除菜单或权限',
});
api[5].list.push({
    order: '3',
    methodId: 'c83111c30738e5e0e60b820e36151b67',
    desc: '更新菜单或权限信息',
});
api[5].list.push({
    order: '4',
    methodId: 'cadc5344ad45a5fd62fc11eed6cfe045',
    desc: '分页查询菜单或权限',
});
api[5].list.push({
    order: '5',
    methodId: '38bbb831a1815f2e7bef6441020fe7f8',
    desc: '查询菜单或权限树形数据',
});
api[5].list.push({
    order: '6',
    methodId: 'e9f17a03b87aecf2240c6430a6f5299a',
    desc: '通关角色获取菜单或权限',
});
api[5].list.push({
    order: '7',
    methodId: '080372a1276fe9898dcaa28f72904f80',
    desc: '通关角色获取请所有菜单',
});
api.push({
    alias: 'SysUserController',
    order: '7',
    desc: '系统用户管理接口',
    link: '系统用户管理接口',
    list: []
})
api[6].list.push({
    order: '1',
    methodId: 'f4c4fd699b5e0f13ffb62a7fc2aaa856',
    desc: '新增用户',
});
api[6].list.push({
    order: '2',
    methodId: '38532125e941a3ec3237d91abc5b8654',
    desc: '更新用户信息',
});
api[6].list.push({
    order: '3',
    methodId: '583bc14335e261df8e2afc7462b97c2e',
    desc: '删除用户',
});
api[6].list.push({
    order: '4',
    methodId: 'e9d57d805cc790f520a9a934b9eb2f41',
    desc: '批量删除用户',
});
api[6].list.push({
    order: '5',
    methodId: 'd360f84d63eac4f5babe63cd965762f9',
    desc: '分页查询用户',
});
api[6].list.push({
    order: '6',
    methodId: 'ec53a9cef8a9f6ae7c2b22f03c22bc65',
    desc: '获取用户详细',
});
api[6].list.push({
    order: '7',
    methodId: 'fc6b6235d1d9532499f8720a9120944b',
    desc: '更新登录用户信息',
});
api[6].list.push({
    order: '8',
    methodId: '304d7ea388e5f8f0dd5e588150ff568f',
    desc: '修稿用户密码',
});
api.push({
    alias: 'SysDashboardController',
    order: '8',
    desc: '系统仪表盘接口',
    link: '系统仪表盘接口',
    list: []
})
api[7].list.push({
    order: '1',
    methodId: '06203db878353ec20ec8c02ad223ba6a',
    desc: '测试服务是否运行成功',
});
api[7].list.push({
    order: '2',
    methodId: '05b426933ce90c6f1847844769a88e59',
    desc: '获取系统数据概览',
});
api[7].list.push({
    order: '3',
    methodId: 'af922171e6937a798ce4dc39cabe0633',
    desc: '获取服务器运行信息',
});
api.push({
    alias: 'SysLoginController',
    order: '9',
    desc: '系统登录相关接口',
    link: '系统登录相关接口',
    list: []
})
api[8].list.push({
    order: '1',
    methodId: '83bdeb0a38c7df7bfe56b14e452ed59d',
    desc: '后台系统用户登录',
});
api[8].list.push({
    order: '2',
    methodId: 'c7681da243a929d0bd21648187f2677e',
    desc: '后台系统用户退出登录',
});
api[8].list.push({
    order: '3',
    methodId: '2dd50fef4d322545261c99c996719080',
    desc: '获取用户登录信息',
});
api[8].list.push({
    order: '4',
    methodId: '84cdebcd2065eb2393b5e275bc60e2b5',
    desc: '获取后台登录验证码',
});
api.push({
    alias: 'SysVersionController',
    order: '10',
    desc: '系统版本管理接口',
    link: '系统版本管理接口',
    list: []
})
api[9].list.push({
    order: '1',
    methodId: '9864e214c18ae299e9debf737127afc7',
    desc: '新增版本信息',
});
api[9].list.push({
    order: '2',
    methodId: '3c89d36901e66ddd373be7a07035f933',
    desc: '批量删除版本',
});
api[9].list.push({
    order: '3',
    methodId: '01b8920e747ab767a7e5c18be57b5941',
    desc: '更新版本信息',
});
api[9].list.push({
    order: '4',
    methodId: '5456e06e6ae256821d5ebc8f22beb7f6',
    desc: '分页查询版本信息',
});
document.onkeydown = keyDownSearch;
function keyDownSearch(e) {
    const theEvent = e;
    const code = theEvent.keyCode || theEvent.which || theEvent.charCode;
    if (code === 13) {
        const search = document.getElementById('search');
        const searchValue = search.value;
        let searchArr = [];
        for (let i = 0; i < api.length; i++) {
            let apiData = api[i];
            const desc = apiData.desc;
            if (desc.toLocaleLowerCase().indexOf(searchValue) > -1) {
                searchArr.push({
                    order: apiData.order,
                    desc: apiData.desc,
                    link: apiData.link,
                    alias: apiData.alias,
                    list: apiData.list
                });
            } else {
                let methodList = apiData.list || [];
                let methodListTemp = [];
                for (let j = 0; j < methodList.length; j++) {
                    const methodData = methodList[j];
                    const methodDesc = methodData.desc;
                    if (methodDesc.toLocaleLowerCase().indexOf(searchValue) > -1) {
                        methodListTemp.push(methodData);
                        break;
                    }
                }
                if (methodListTemp.length > 0) {
                    const data = {
                        order: apiData.order,
                        desc: apiData.desc,
                        alias: apiData.alias,
                        link: apiData.link,
                        list: methodListTemp
                    };
                    searchArr.push(data);
                }
            }
        }
        let html;
        if (searchValue === '') {
            const liClass = "";
            const display = "display: none";
            html = buildAccordion(api,liClass,display);
            document.getElementById('accordion').innerHTML = html;
        } else {
            const liClass = "open";
            const display = "display: block";
            html = buildAccordion(searchArr,liClass,display);
            document.getElementById('accordion').innerHTML = html;
        }
        const Accordion = function (el, multiple) {
            this.el = el || {};
            this.multiple = multiple || false;
            const links = this.el.find('.dd');
            links.on('click', {el: this.el, multiple: this.multiple}, this.dropdown);
        };
        Accordion.prototype.dropdown = function (e) {
            const $el = e.data.el;
            let $this = $(this), $next = $this.next();
            $next.slideToggle();
            $this.parent().toggleClass('open');
            if (!e.data.multiple) {
                $el.find('.submenu').not($next).slideUp("20").parent().removeClass('open');
            }
        };
        new Accordion($('#accordion'), false);
    }
}

function buildAccordion(apiData, liClass, display) {
    let html = "";
    if (apiData.length > 0) {
         for (let j = 0; j < apiData.length; j++) {
            html += '<li class="'+liClass+'">';
            html += '<a class="dd" href="#' + apiData[j].alias + '">' + apiData[j].order + '.&nbsp;' + apiData[j].desc + '</a>';
            html += '<ul class="sectlevel2" style="'+display+'">';
            let doc = apiData[j].list;
            for (let m = 0; m < doc.length; m++) {
                html += '<li><a href="#' + doc[m].methodId + '">' + apiData[j].order + '.' + doc[m].order + '.&nbsp;' + doc[m].desc + '</a> </li>';
            }
            html += '</ul>';
            html += '</li>';
        }
    }
    return html;
}