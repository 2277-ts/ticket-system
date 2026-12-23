package com.workorder.ticketsystem.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.workorder.ticketsystem.entity.TicketType;
import com.workorder.ticketsystem.mapper.TicketTypeMapper;
import com.workorder.ticketsystem.service.TicketTypeService;
import org.springframework.stereotype.Service;

@Service
public class TicketTypeServiceImpl extends ServiceImpl<TicketTypeMapper, TicketType>
implements TicketTypeService {
}
