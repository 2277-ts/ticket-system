package com.workorder.ticketsystem.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.workorder.ticketsystem.entity.Department;
import com.workorder.ticketsystem.mapper.DepartmentMapper;
import com.workorder.ticketsystem.service.DepartmentService;
import org.springframework.stereotype.Service;

@Service
public class DepartmentServiceImpl extends ServiceImpl<DepartmentMapper, Department>
        implements DepartmentService {
}
