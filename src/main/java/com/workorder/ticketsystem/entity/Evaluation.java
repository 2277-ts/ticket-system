package com.workorder.ticketsystem.entity;

import com.baomidou.mybatisplus.annotation.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Data;

import java.io.Serializable;
import java.time.LocalDateTime;


@Data
@TableName("evaluation")
public class Evaluation implements Serializable {

    private static final long  serialVersionUID = 1L;
    @TableId(type = IdType.AUTO)
    private Long id;

    private Long ticketId;
    private Long evaluationId;
    private Long targetUserId;

    @Min(value = 1,message = "评分最低为1")
    @Max(value = 5,message = "评分最高为5")
    private Integer score;

    private String content;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createTime;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updateTime;

    @TableLogic  //逻辑删除,对外不开放,对内依旧保留数据
    private Integer isDeleted;


}
