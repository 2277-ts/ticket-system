package com.workorder.ticketsystem.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.workorder.ticketsystem.entity.Ticket;
import com.workorder.ticketsystem.mapper.TicketMapper;
import com.workorder.ticketsystem.service.TicketService;
import org.springframework.stereotype.Service;

@Service
public class TicketServiceImpl extends ServiceImpl<TicketMapper, Ticket> implements
        TicketService {
}
