package com.workorder.ticketsystem.config;


import com.baomidou.mybatisplus.core.handlers.MetaObjectHandler;
import org.apache.ibatis.reflection.MetaObject;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class AutoFillHandler implements MetaObjectHandler {

    //插入数据的规则
    @Override
    public void insertFill(MetaObject metaObject) {
        this.strictInsertFill(metaObject,"createTime", LocalDateTime.class,
                LocalDateTime.now());
        this.strictInsertFill(metaObject,"updateTime",LocalDateTime.class,
                LocalDateTime.now());
    }

    //更新数据的规则
    @Override
    public void updateFill(MetaObject metaObject) {
        this.strictUpdateFill(metaObject,"updateTime",LocalDateTime.class,
                LocalDateTime.now());

    }
}
