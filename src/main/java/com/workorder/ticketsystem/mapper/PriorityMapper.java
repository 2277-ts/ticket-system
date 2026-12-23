package com.workorder.ticketsystem.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.workorder.ticketsystem.entity.Priority;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface PriorityMapper extends BaseMapper<Priority> {
}
