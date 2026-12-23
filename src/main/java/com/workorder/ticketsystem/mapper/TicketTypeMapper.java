package com.workorder.ticketsystem.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.workorder.ticketsystem.entity.TicketType;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface TicketTypeMapper extends BaseMapper<TicketType> {
}
