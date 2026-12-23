package com.workorder.ticketsystem.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;

import java.io.Serializable;
import java.time.LocalDateTime;

@Data
@TableName("ticket")
public class Ticket implements Serializable {

    private static final long  serialVersionUID = 1L;

    @TableId(type = IdType.AUTO)
    private Long id;

    private String title;
    private String description;

    private Long ticketTypeId;
    private Long priorityId;
    private Long departmentId;
    private Long submitterId;
    //处理人,领导指派后填入
    private Long assigneeId;

    private Integer status;

    private String resolveNote;
    private String rejectReason;
    private String suspendReason;

    private LocalDateTime assignedTime;
    private LocalDateTime resolveTime;
    private LocalDateTime closedTime;

    //创建时间(注解是表字段  小括号是告诉mabatisplus自动帮我填这个表字段)
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createTime;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updateTime;

    @TableLogic  //逻辑删除,对外不开放,对内依旧保留数据
    private Integer isDeleted;

}
