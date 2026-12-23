package com.workorder.ticketsystem.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.workorder.ticketsystem.entity.Priority;
import com.workorder.ticketsystem.mapper.PriorityMapper;
import com.workorder.ticketsystem.service.PriorityService;
import org.springframework.stereotype.Service;

@Service
public class PriorityServiceImpl extends ServiceImpl<PriorityMapper, Priority>
implements PriorityService {
}
