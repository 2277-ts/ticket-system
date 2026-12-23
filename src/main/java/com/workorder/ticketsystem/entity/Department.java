package com.workorder.ticketsystem.entity;


import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;

import java.io.Serializable;
import java.time.LocalDateTime;

@Data
@TableName("department")
public class Department implements Serializable {

    private static final long  serialVersionUID = 1L;

    //部门id
    @TableId(type = IdType.AUTO)
    private Long id;

    private String name;

    private Long parentId;
    private Long leaderId;
    private Long sortId;

    private Integer status;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createTime;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updateTime;

    @TableLogic
    private Integer isDeleted;

}
